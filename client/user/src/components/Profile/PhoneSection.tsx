'use client'

import { type ShippingInfo as ShippingInfoType } from '@/types/book'
import { Button, Icon, InputField, TitleLabel } from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import { formatPhone } from '@tookscan/utils'
import clsx from 'clsx'
<<<<<<< HEAD
import { useState, useEffect } from 'react'

=======
import { useState } from 'react'

import { usePhoneVerification } from '../../app/(nonRoot)/apply/_components/ShippingInfo/hooks/usePhoneVerification'
>>>>>>> 45f7a18 (	modified:   client/user/src/app/(nonRoot)/apply/_components/ShippingInfo/ShippingInfo.tsx)
import { useVerificationFlow } from '../../app/(nonRoot)/auth/_hook/verification/useVerificationFlow'
import { useFormContext } from 'react-hook-form'

export function PhoneSection() {
  const { watch, setValue } = useFormContext<ShippingInfoType>()
  const phone = watch('phone')
  const recipient = watch('recipient')
  const [isEditing, setIsEditing] = useState(false)
  const [tryCnt, setTryCnt] = useState(0)
  const { open: openSheet, close: closeSheet } = useBottomSheet()
  const [verifyBlockEnd, setVerifyBlockEnd] = useState<number | null>(null)
  const [blockEnd, setBlockEnd] = useState<number | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { showToast } = useToast()

  const [verificationCode, setVerificationCode] = useState('')
  const [isVerified, setIsVerified] = useState(false)
  const [showVerificationInput, setShowVerificationInput] = useState(false)
  const [autoVerifyTriggered, setAutoVerifyTriggered] = useState(false)

  const {
    isBlocked,
<<<<<<< HEAD
    isSending,
    isVerifying,
    isVerificationSent,
    verificationError,
    verificationTimer,
    isVerificationExpired,
    cooldownTime,
    isCooldown,
    sendVerification,
    verifyCode,
    resetFlow,
=======
    isSending: isSendingFlow,
    isVerifying: isVerifyingFlow,
>>>>>>> 45f7a18 (	modified:   client/user/src/app/(nonRoot)/apply/_components/ShippingInfo/ShippingInfo.tsx)
  } = useVerificationFlow()

  // showVerificationInput: 인증번호 발송 후 입력창 노출
  useEffect(() => {
    setShowVerificationInput(isVerificationSent)
  }, [isVerificationSent])

  // 자동 인증번호 검증 (6자리 입력이 되는 순간 딱 한 번만 실행)
  useEffect(() => {
    if (!showVerificationInput || isVerified || isVerificationExpired) return

    if (verificationCode.length === 6 && !autoVerifyTriggered) {
      verifyCode(
        { phone: phone || '', verificationCode },
        {
          onSuccess: () => setIsVerified(true),
          onError: () => setIsVerified(false),
        }
      )
      setAutoVerifyTriggered(true)
    } else if (verificationCode.length < 6) {
      setIsVerified(false)
      setAutoVerifyTriggered(false)
    }
  }, [
    verificationCode,
<<<<<<< HEAD
    showVerificationInput,
    isVerified,
    isVerificationExpired,
    phone,
    verifyCode,
    autoVerifyTriggered,
  ])

  // resetVerification: 인증 상태만 리셋
  function resetVerification() {
    setIsVerified(false)
    setShowVerificationInput(false)
    setVerificationCode('')
  }
=======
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
    recipient: recipient || '',
    phone: phone || '',
    isBlockActive: isBlocked,
    isModalOpen: false,
    onFail: (type) => {
      // no-op
    },
  })
>>>>>>> 45f7a18 (	modified:   client/user/src/app/(nonRoot)/apply/_components/ShippingInfo/ShippingInfo.tsx)

  // 휴대폰 입력 변경
  function onPhoneChange(e: React.ChangeEvent<HTMLInputElement>) {
    const formatted = formatPhone(e.target.value)
    setValue('phone', formatted)
    resetFlow()
    resetVerification()
  }

  function toggleEdit() {
    setIsEditing((p) => !p)
  }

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
  function onSendClick() {
    if (isBlocked) {
      showToast('30분 동안 인증번호 발송이 제한됩니다.')
      return
    }
<<<<<<< HEAD
    sendVerification(recipient, phone)
    setShowVerificationInput(true)
    setIsVerified(false)
    setVerificationCode('')
=======
    try {
      const res = await handleSendAuthCode()
      const cnt = res?.data?.tryCnt ?? 0
      setTryCnt(cnt)
      if (cnt === 4) {
        // no-op
      }
    } catch (err) {
      if (
        err &&
        typeof err === 'object' &&
        'status' in err &&
        (err as { status?: number }).status === 429
      ) {
        showToast('너무 많은 시도입니다. 30분 후 다시 시도해주세요.')
      }
    }
>>>>>>> 45f7a18 (	modified:   client/user/src/app/(nonRoot)/apply/_components/ShippingInfo/ShippingInfo.tsx)
  }

  // 인증번호 확인 (수동)
  function onVerifyClick() {
    if (!verificationCode || isVerificationExpired) return
    verifyCode(
      { phone: phone || '', verificationCode },
      {
        onSuccess: () => setIsVerified(true),
        onError: () => setIsVerified(false),
      }
    )
  }

  const isPhoneValid = phone && phone.replace(/\D/g, '').length === 11
  const isVerificationValid = verificationCode.length === 6

  return (
    <>
      <TitleLabel
        size="lg"
        title="휴대폰 번호"
        description={
          <span className="flex w-full items-center justify-between">
            실시간으로 주문 및 PDF 배송 과정을 알려드려요.
            <button type="button" onClick={toggleEdit} className="flex">
              <Icon
                id="modify"
                width={15}
                height={15}
                className={isEditing ? 'text-blue-primary' : 'text-gray-500'}
              />
            </button>
          </span>
        }
      />
      <div className="flex flex-col gap-2">
        <div className={clsx('flex gap-2', isVerified && 'opacity-50')}>
          <InputField
            type="tel"
            value={phone}
            onChange={onPhoneChange}
            placeholder="휴대폰 번호 입력"
            readOnly={isVerified || !isEditing}
            inputMode="numeric"
          />
          {isEditing && (
            <Button
              type="button"
              size="md"
              onClick={onSendClick}
              disabled={
                !isPhoneValid ||
                isSending ||
                isVerified ||
                isCooldown ||
                isBlocked
              }
              className="h-[2.875rem] w-fit whitespace-nowrap px-6 py-3"
            >
              {isCooldown && cooldownTime > 0
                ? `재발송 (${cooldownTime}s)`
                : '인증번호 발송'}
            </Button>
          )}
        </div>
        {showVerificationInput && (
          <>
            <InputField
              className="max-w-full"
              type="text"
              value={verificationCode}
              onChange={(e) =>
                setVerificationCode(
                  e.target.value.replace(/\D/g, '').slice(0, 6)
                )
              }
              placeholder="인증번호"
              readOnly={isVerified}
              suffix={
                verificationTimer && (
                  <span className={clsx(isVerificationExpired && 'text-error')}>
                    {verificationTimer}
                  </span>
                )
              }
            />
            {(verificationError || isVerificationExpired) && !isVerified && (
              <div className="text-error caption1 mt-1">
                {verificationError ||
                  '입력할 수 있는 시간이 지났어요. 인증번호를 다시 발송해주세요.'}
              </div>
            )}
            <Button
              type="button"
              onClick={onVerifyClick}
              disabled={
                isVerifying ||
                !isVerificationValid ||
                isVerificationExpired ||
                isVerified
              }
              className="h-[2.875rem] w-full px-6 py-3"
            >
              {isVerified ? '본인인증 완료' : '인증하기'}
            </Button>
          </>
        )}
      </div>
    </>
  )
}