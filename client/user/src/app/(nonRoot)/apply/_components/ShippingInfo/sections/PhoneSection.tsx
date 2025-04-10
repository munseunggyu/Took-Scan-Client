'use client'

import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import { Button, InputField, TitleLabel } from '@tookscan/components'
import clsx from 'clsx'
import { usePhoneVerification } from '../hooks/usePhoneVerification'
import { formatPhone } from '../utils/phone'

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
  const {
    isVerified,
    showVerificationInput,
    timeLeft,
    verificationCode,
    setVerificationCode,
    isVerificationValid,
    isPhoneValid,
    isSendingAuthCode,
    isVerifyingAuth,
    handleSendAuthCode,
    handleVerifyAuthCode,
    resetVerification,
  } = usePhoneVerification({
    recipient: shippingInfo.recipient,
    phone: shippingInfo.phone,
  })

  function onPhoneChange(value: string) {
    handleChange('phone', formatPhone(value))
    // 회원정보와 동일 해제
    if (isSameAsDefault) {
      onToggleSameAsDefault()
    }
    // 인증 초기화
    resetVerification()
  }

  return (
    <>
      <TitleLabel size="lg" type="required" title="전화번호" />
      <div className={clsx('flex gap-2', isVerified && 'opacity-50')}>
        <InputField
          type="phone"
          value={shippingInfo.phone}
          onChange={(e) => onPhoneChange(e.target.value)}
          placeholder="010-0000-0000"
        />
        <Button
          size="md"
          onClick={handleSendAuthCode}
          disabled={
            !isPhoneValid ||
            isSendingAuthCode ||
            shippingInfo.recipient.trim() === '' ||
            (showVerificationInput && timeLeft > 0) ||
            isVerified
          }
          className="px-6 py-3"
        >
          인증받기
        </Button>
      </div>

      {showVerificationInput && !isVerified && (
        <>
          <TitleLabel size="lg" type="required" title="인증번호" />
          <div className="flex gap-2">
            <InputField
              type="simple"
              value={verificationCode}
              onChange={(e) => {
                const raw = e.target.value.replace(/\D/g, '').slice(0, 6)
                setVerificationCode(raw)
              }}
              placeholder="인증번호"
              suffix={`${Math.floor(timeLeft / 60)}:${String(timeLeft % 60).padStart(2, '0')}`}
            />
            <Button
              size="md"
              onClick={handleVerifyAuthCode}
              disabled={isVerifyingAuth || !isVerificationValid}
              className="px-6 py-3"
            >
              인증하기
            </Button>
          </div>
        </>
      )}
    </>
  )
}
