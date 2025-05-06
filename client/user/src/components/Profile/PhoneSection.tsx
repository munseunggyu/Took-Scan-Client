'use client'

import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import { Button, Icon, InputField, TitleLabel } from '@tookscan/components'
import { useBottomSheet } from '@tookscan/hooks/useBottomSheet'
import clsx from 'clsx'
import { useEffect, useState } from 'react'
import { PhoenLimitWarningModal } from '../../app/(nonRoot)/apply/_components/Modal/PhoenLimitWarningModal'
import { PhoneLimitModal } from '../../app/(nonRoot)/apply/_components/Modal/PhoneLimitModal'
import { usePhoneVerification } from '../../app/(nonRoot)/apply/_components/ShippingInfo/hooks/usePhoneVerification'
import { formatPhone } from '../../app/(nonRoot)/apply/_components/ShippingInfo/utils/phone'

interface PhoneSectionProps {
  shippingInfo: ShippingInfoType
  handleChange: (key: keyof ShippingInfoType, value: string) => void
  isSameAsDefault: boolean
  onToggleSameAsDefault: () => void
}

export function PhoneSection({
  shippingInfo,
  handleChange,
  isSameAsDefault,
  onToggleSameAsDefault,
}: PhoneSectionProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [sendCooldown, setSendCooldown] = useState(0) // 발송 쿨다운(초)
  const [verifyBlockEnd, setVerifyBlockEnd] = useState<number | null>(null) // 30분 차단 종료 시각(ms)
  const { open: openSheet, close: closeSheet } = useBottomSheet()

  const {
    isVerified,
    showVerificationInput,
    timeLeft: verifyTimer,
    verificationCode,
    setVerificationCode,
    isVerificationValid,
    isPhoneValid,
    isSendingAuthCode,
    isVerifyingAuth,
    resetVerification,
    handleSendAuthCode,
    handleVerifyAuthCode,
  } = usePhoneVerification({
    recipient: shippingInfo.recipient,
    phone: shippingInfo.phone,
  })

  // 입력값 변경 시 편집 모드 토글
  function onPhoneChange(value: string) {
    const formatted = formatPhone(value)
    handleChange('phone', formatted)
    if (isSameAsDefault && formatted !== shippingInfo.defaultPhone) {
      onToggleSameAsDefault()
    }
    resetVerification()
  }

  function toggleEdit() {
    setIsEditing((prev) => !prev)
    if (!isEditing && isSameAsDefault) {
      onToggleSameAsDefault()
    }
  }

  // 3분(180초) 발송 쿨다운 타이머
  useEffect(() => {
    if (sendCooldown > 0) {
      const id = setInterval(() => setSendCooldown((s) => s - 1), 1000)
      return () => clearInterval(id)
    }
  }, [sendCooldown])

  // 30분 차단 타이머
  useEffect(() => {
    if (verifyBlockEnd && Date.now() < verifyBlockEnd) {
      const id = setInterval(() => {
        if (Date.now() >= verifyBlockEnd) {
          setVerifyBlockEnd(null)
        }
      }, 1000)
      return () => clearInterval(id)
    }
  }, [verifyBlockEnd])

  // 인증번호 발송 핸들러
  async function onSendClick() {
    // 이미 차단 중이라면 바로 차단 모달
    if (verifyBlockEnd && Date.now() < verifyBlockEnd) {
      openSheet(<PhoneLimitModal onClose={closeSheet} />)
      return
    }

    try {
      const res = await handleSendAuthCode()
      const cnt = res?.data?.try_cnt

      // 발송 성공하면 180초 쿨다운 시작
      setSendCooldown(180)

      // 4회째 요청 경고
      if (cnt === 4) {
        openSheet(<PhoenLimitWarningModal onClose={closeSheet} />)
      }
      // (5회째는 API에서 차단 응답을 내려줄 것이므로, 여긴 생략)
    } catch (err) {
      if (err instanceof Error) {
        const error = err as {
          response?: { status?: number; data?: { errorCode?: string } }
        }
        const status = error.response?.status
        const code = error.response?.data?.errorCode
        if (status === 429 && Number(code) === 42901) {
          openSheet(<PhoneLimitModal onClose={closeSheet} />)
        }
      }
    }
  }

  // 인증번호 확인 핸들러
  async function onVerifyClick() {
    // 차단 중이라면 모달만
    if (verifyBlockEnd && Date.now() < verifyBlockEnd) {
      openSheet(<PhoneLimitModal onClose={closeSheet} />)
      return
    }

    try {
      const res = await handleVerifyAuthCode()
      // 실패 응답에 try_cnt가 5면 30분 차단
      if (!res.success && res.data?.try_cnt === 5) {
        const until = Date.now() + 30 * 60 * 1000
        setVerifyBlockEnd(until)
        openSheet(<PhoneLimitModal onClose={closeSheet} />)
      }
    } catch {
      // 훅에서 토스트 처리, 별도 로직 불필요
    }
  }

  return (
    <>
      <TitleLabel
        size="lg"
        type="default"
        title="휴대폰 번호"
        description={
          <span className="flex items-center gap-1">
            실시간으로 주문 및 PDF 배송 과정을 알려드려요.
            <button onClick={toggleEdit}>
              <Icon
                id="modify"
                width={15}
                height={15}
                className="text-gray-500"
              />
            </button>
          </span>
        }
      />

      <div
        className={clsx(
          'flex max-w-full justify-between gap-2',
          isVerified && 'opacity-50'
        )}
      >
        <InputField
          type="phone"
          value={shippingInfo.phone}
          onChange={(e) => onPhoneChange(e.target.value)}
          placeholder="휴대폰 번호 입력"
          readOnly={!isEditing}
          className="max-w-full"
        />
        {isEditing && (
          <Button
            size="md"
            onClick={onSendClick}
            disabled={
              !isPhoneValid ||
              isSendingAuthCode ||
              shippingInfo.recipient.trim() === '' ||
              sendCooldown > 0 ||
              isVerified
            }
            className="w-6.5rem px-6 py-3"
          >
            {sendCooldown > 0
              ? `${Math.floor(sendCooldown / 60)}:${String(sendCooldown % 60).padStart(2, '0')}`
              : '인증번호 발송'}
          </Button>
        )}
      </div>

      {showVerificationInput && !isVerified && (
        <>
          <InputField
            className="max-w-full"
            type="simple"
            value={verificationCode}
            onChange={(e) => {
              const raw = e.target.value.replace(/\D/g, '').slice(0, 6)
              setVerificationCode(raw)
            }}
            placeholder="인증번호"
            suffix={`${Math.floor(verifyTimer / 60)}:${String(verifyTimer % 60).padStart(2, '0')}`}
          />
          <Button
            onClick={onVerifyClick}
            disabled={
              isVerifyingAuth ||
              !isVerificationValid ||
              (verifyBlockEnd !== null && Date.now() < verifyBlockEnd)
            }
            className="w-full px-6 py-3"
          >
            본인 인증하기
          </Button>
        </>
      )}
    </>
  )
}
