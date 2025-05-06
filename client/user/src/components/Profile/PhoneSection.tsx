'use client'

import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import { Button, Icon, InputField, TitleLabel } from '@tookscan/components'
import clsx from 'clsx'
import { useEffect, useState } from 'react'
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
  const [isEditing, setIsEditing] = useState(false) // 연필 아이콘 클릭 상태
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
    const formattedValue = formatPhone(value)
    handleChange('phone', formattedValue)

    // 회원정보와 동일 체크 해제
    if (isSameAsDefault && formattedValue !== shippingInfo.defaultPhone) {
      onToggleSameAsDefault()
    }
    // 인증 초기화
    resetVerification()
  }

  function handleEditToggle() {
    setIsEditing((prev) => !prev)
    if (!isEditing && isSameAsDefault) {
      onToggleSameAsDefault()
    }
  }

  // 전화번호가 회원정보와 동일한지 체크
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

  return (
    <>
      <TitleLabel
        size="lg"
        type="default"
        title="휴대폰 번호"
        description={
          <span className="flex items-center gap-1">
            실시간으로 주문 및 PDF 배송 과정을 알려드려요.
            <button onClick={handleEditToggle}>
              <Icon
                id="modify"
                width={15}
                height={15}
                className="flex text-gray-500"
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
          readOnly={!isEditing}
          className="max-w-full"
        />
        {isEditing && (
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
            인증번호 발송
          </Button>
        )}
      </div>

      {showVerificationInput && !isVerified && (
        <>
          <InputField
            className="w-full"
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
            onClick={handleVerifyAuthCode}
            disabled={isVerifyingAuth || !isVerificationValid}
            className="w-full px-6 py-3"
          >
            본인 인증하기
          </Button>
        </>
      )}
    </>
  )
}
