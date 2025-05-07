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
  const [verifyBlockEnd, setVerifyBlockEnd] = useState<number | null>(null)
  const { open: openSheet, close: closeSheet } = useBottomSheet()
  const [blockEnd, setBlockEnd] = useState<number | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const isBlockActive = !!(verifyBlockEnd && Date.now() < verifyBlockEnd)

  const {
    isVerified,
    showVerificationInput,
    verificationCode,
    setVerificationCode,
    sendCooldown,
    isTimeout,
    errorMessage,
    isPhoneValid,
    isVerificationValid,
    isSendingAuthCode,
    isVerifyingAuth,
    resetVerification,
    handleSendAuthCode,
    handleVerifyAuthCode,
    isSendButtonCooldown,
  } = usePhoneVerification({
    recipient: shippingInfo.recipient,
    phone: shippingInfo.phone,
    isBlockActive,
    isModalOpen,
    onFail: (type) => {
      setIsModalOpen(true)
      if (type === 'wrongAttempts') {
        openSheet(
          <PhoneLimitModal
            onClose={() => {
              setIsModalOpen(false)
              setVerificationCode('')
              closeSheet()
            }}
            variant="wrongAttempts"
          />
        )
      } else if (type === 'timeout') {
        openSheet(
          <PhoneLimitModal
            onClose={() => {
              setIsModalOpen(false)
              closeSheet()
            }}
            variant="timeout"
          />
        )
      }
    },
  })

  // 휴대폰 입력 변경
  function onPhoneChange(v: string) {
    const formatted = formatPhone(v)
    handleChange('phone', formatted)
    if (isSameAsDefault && formatted !== shippingInfo.defaultPhone) {
      onToggleSameAsDefault()
    }
    resetVerification()
  }

  // 수정 토글
  function toggleEdit() {
    setIsEditing((p) => !p)
    if (!isEditing && isSameAsDefault) onToggleSameAsDefault()
  }

  // defaultPhone 재동기화
  useEffect(() => {
    if (!isSameAsDefault && shippingInfo.phone === shippingInfo.defaultPhone) {
      onToggleSameAsDefault()
    }
  }, [
    shippingInfo.phone,
    shippingInfo.defaultPhone,
    isSameAsDefault,
    onToggleSameAsDefault,
  ])

  // 30분 차단 타이머
  useEffect(() => {
    if (verifyBlockEnd && Date.now() < verifyBlockEnd) {
      const iv = setInterval(() => {
        if (Date.now() >= verifyBlockEnd) setVerifyBlockEnd(null)
      }, 1000)
      return () => clearInterval(iv)
    }
  }, [verifyBlockEnd])

  // 인증번호 발송
  async function onSendClick() {
    // 30분 차단 중
    if (blockEnd && Date.now() < blockEnd) {
      return
    }
    try {
      const res = await handleSendAuthCode()
      const cnt = res?.data?.tryCnt
      if (cnt === 4) {
        openSheet(<PhoenLimitWarningModal onClose={closeSheet} />)
      }
      if (cnt === 5) {
        // 5회 제한: 30분 차단 시작 + 3분 검증 타이머 시작
        setBlockEnd(Date.now() + 30 * 60 * 1000)
        setVerifyBlockEnd(Date.now() + 3 * 60 * 1000)
      }
    } catch (err) {
      // 429 등 에러 응답에서 차단 처리
      if (
        err &&
        typeof err === 'object' &&
        'status' in err &&
        (err as { status?: number }).status === 429
      ) {
        setBlockEnd(Date.now() + 30 * 60 * 1000)
      }
    }
  }

  // 인증번호 확인
  async function onVerifyClick() {
    // 5회 전송 후 3분 검증 타이머 분기
    if (verifyBlockEnd && Date.now() < verifyBlockEnd) {
      try {
        const res = await handleVerifyAuthCode()
        if (res !== true && !res.success) {
          openSheet(
            <PhoneLimitModal onClose={closeSheet} variant="wrongAttempts" />
          )
        }
      } catch {
        openSheet(
          <PhoneLimitModal onClose={closeSheet} variant="wrongAttempts" />
        )
      }
      return
    }
    // 3분 경과 후(타임아웃)
    if (verifyBlockEnd && Date.now() >= verifyBlockEnd) {
      setIsModalOpen(true)
      openSheet(
        <PhoneLimitModal
          onClose={() => {
            setIsModalOpen(false)
            closeSheet()
          }}
          variant="timeout"
        />
      )
      return
    }
    // 정상 검증 플로우
    try {
      const res = await handleVerifyAuthCode()
      if (res !== true && !res.success) {
        openSheet(
          <PhoneLimitModal onClose={closeSheet} variant="wrongAttempts" />
        )
      }
    } catch {
      // 에러 메시지는 hook에서 처리
    }
  }

  useEffect(() => {
    if (!showVerificationInput || isVerified || isTimeout || isModalOpen) return
    // ... 이하 생략
  }, [
    verificationCode,
    showVerificationInput,
    isVerified,
    isTimeout,
    isBlockActive,
    isModalOpen,
  ])

  return (
    <>
      <TitleLabel
        size="lg"
        type="default"
        title="휴대폰 번호"
        description={
          <span className="flex w-full items-center justify-between">
            실시간으로 주문 및 PDF 배송 과정을 알려드려요.
            <button onClick={toggleEdit} className="flex">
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

      <div className={clsx('flex gap-2', isVerified && 'opacity-50')}>
        <InputField
          type="phone"
          value={shippingInfo.phone}
          onChange={(e) => onPhoneChange(e.target.value)}
          placeholder="휴대폰 번호 입력"
          readOnly={isVerified || !isEditing}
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
              isVerified ||
              isSendButtonCooldown ||
              !!(blockEnd && Date.now() < blockEnd)
            }
            className="w-6.5rem px-6 py-3"
          >
            {sendCooldown > 0 ? '인증번호 재발송' : '인증번호 발송'}
          </Button>
        )}
      </div>

      {showVerificationInput && (
        <>
          <InputField
            className="max-w-full"
            type="simple"
            value={verificationCode}
            onChange={(e) =>
              setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))
            }
            placeholder="인증번호"
            readOnly={isVerified}
            suffix={
              sendCooldown > 0 && (
                <span className={clsx(sendCooldown === 0 && 'text-error')}>
                  {`${Math.floor(sendCooldown / 60)}:${String(
                    sendCooldown % 60
                  ).padStart(2, '0')}`}
                </span>
              )
            }
          />

          {/* 에러 메시지 or 시간 초과 메시지 */}
          {(errorMessage || isTimeout) && (
            <div className="mt-1 text-error caption1">
              {errorMessage ||
                '입력할 수 있는 시간이 지났어요. 인증번호를 다시 발송해주세요.'}
            </div>
          )}

          <Button
            onClick={onVerifyClick}
            disabled={
              isVerifyingAuth || !isVerificationValid || isTimeout || isVerified
            }
            className="w-full px-6 py-3"
          >
            {isVerified ? '본인인증 완료' : '본인 인증하기'}
          </Button>
        </>
      )}
    </>
  )
}
