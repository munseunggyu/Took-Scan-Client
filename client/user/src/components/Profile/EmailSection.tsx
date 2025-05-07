'use client'

import { testEmail } from '@/api'
import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import { Button, Icon, InputField, TitleLabel } from '@tookscan/components'
import { useCallback, useEffect, useState } from 'react'

interface EmailSectionProps {
  shippingInfo: ShippingInfoType
  handleChange: (key: keyof ShippingInfoType, value: string) => void
  isFirstOrder: boolean
  onEmailTested: (isTested: boolean) => void
  isSameAsDefault: boolean
  onToggleSameAsDefault: () => void
}

export function EmailSection({
  shippingInfo,
  handleChange,
  isFirstOrder,
  onEmailTested,
  isSameAsDefault,
  onToggleSameAsDefault,
}: EmailSectionProps) {
  const [isTestEmailSent, setIsTestEmailSent] = useState(false)
  const [isEmailTested, setIsEmailTested] = useState(false)
  const [isEditing, setIsEditing] = useState(false)

  const handleEditToggle = () => {
    setIsEditing((prev) => !prev)
    if (!isEditing && isSameAsDefault) {
      onToggleSameAsDefault()
    }
  }

  // 이메일이 회원정보와 동일한지 체크
  useEffect(() => {
    if (!isSameAsDefault && shippingInfo.email === shippingInfo.defaultEmail) {
      onToggleSameAsDefault()
    }
  }, [
    shippingInfo.email,
    shippingInfo.defaultEmail,
    isSameAsDefault,
    onToggleSameAsDefault,
  ])

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newEmail = e.target.value
    handleChange('email', newEmail)

    // 회원정보와 동일 체크 해제
    if (isSameAsDefault && newEmail !== shippingInfo.defaultEmail) {
      onToggleSameAsDefault()
    }
  }

  const handleTestEmail = useCallback(async () => {
    setIsTestEmailSent(true)
    try {
      await testEmail(shippingInfo.email)
      setIsEmailTested(true)
      onEmailTested(true)
      console.log('테스트 메일 전송 성공')
    } catch {
      setIsEmailTested(false)
      onEmailTested(false)
      console.log('테스트 메일 전송 실패')
    } finally {
      setTimeout(() => setIsTestEmailSent(false), 3000)
    }
  }, [shippingInfo.email, onEmailTested])

  return (
    <>
      <TitleLabel
        size="lg"
        title="이메일"
        description={
          <span className="flex w-full items-center justify-between">
            {isFirstOrder ? '첫 주문시 이메일 테스트가 필수입니다.' : undefined}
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
      <div className="flex w-full flex-col gap-2">
        <div className="flex flex-col gap-2">
          <InputField
            type="simple"
            value={shippingInfo.email}
            onChange={handleEmailChange}
            placeholder="email@example.com"
            readOnly={!isEditing}
            className="max-w-full"
          />
          <Button
            size="md"
            className="w-max-full w-full whitespace-nowrap px-6 py-3"
            onClick={handleTestEmail}
            disabled={
              !shippingInfo.email ||
              isTestEmailSent ||
              (isFirstOrder && isEmailTested)
            }
          >
            {isTestEmailSent ? '전송 중...' : '테스트 메일 발송'}
          </Button>
        </div>
        <div className="text-blue-primary caption1">
          테스트 메일을 발송해서 메일이 잘 왔는지 꼭 확인해주세요!
        </div>
      </div>
    </>
  )
}
