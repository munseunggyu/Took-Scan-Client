'use client'

import { testEmail } from '@/api'
import { isValidEmail } from '@/app/(nonRoot)/apply/_utils/purchaseUtils'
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
  const [testEmailCount, setTestEmailCount] = useState(0)
  const [cooldown, setCooldown] = useState(0) // 10초 쿨다운
  const [blockUntil, setBlockUntil] = useState<number | null>(null) // 10분 블록
  const [toastOpen, setToastOpen] = useState(false)

  // 10초 쿨다운 타이머
  useEffect(() => {
    if (cooldown > 0) {
      const timer = setInterval(() => setCooldown((c) => c - 1), 1000)
      return () => clearInterval(timer)
    }
  }, [cooldown])

  // 10분 블록 타이머
  useEffect(() => {
    if (blockUntil && blockUntil > Date.now()) {
      const timer = setInterval(() => {
        if (blockUntil <= Date.now()) setBlockUntil(null)
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [blockUntil])

  const isEmailValid = isValidEmail(shippingInfo.email)
  const isBlocked = !!(blockUntil && blockUntil > Date.now())
  const isButtonDisabled =
    !isEmailValid ||
    isTestEmailSent ||
    (isFirstOrder && isEmailTested) ||
    isBlocked ||
    cooldown > 0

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
    if (isSameAsDefault && newEmail !== shippingInfo.defaultEmail) {
      onToggleSameAsDefault()
    }
  }

  const handleTestEmail = useCallback(async () => {
    setIsTestEmailSent(true)
    setTestEmailCount((prev) => {
      // 1,2회차는 prev+1, 3회차 이상은 무조건 3으로 고정
      const next = Math.min(prev + 1, 3)
      if (next <= 2) {
        // 1·2번째: 10초 쿨다운
        setCooldown(10)
        setTimeout(() => setIsTestEmailSent(false), 10000)
      } else {
        // 3번째(및 그 이후): 10분 블록
        setBlockUntil(Date.now() + 10 * 60 * 1000)
        // 버튼 비활성화는 isBlocked 로직에만 맡기기 위해
        setIsTestEmailSent(false)
      }
      return next
    })
    try {
      await testEmail(shippingInfo.email)
      setIsEmailTested(true)
      onEmailTested(true)
      setToastOpen(true)
      setTimeout(() => setToastOpen(false), 2000)
    } catch {
      setIsEmailTested(false)
      onEmailTested(false)
    }
  }, [shippingInfo.email, onEmailTested])

  // 버튼 텍스트
  let buttonText =
    testEmailCount === 0 ? '테스트 메일 발송' : '테스트 메일 재발송'
  if (isBlocked) {
    const remain = Math.ceil((blockUntil! - Date.now()) / 1000)
    const min = Math.floor(remain / 60)
    const sec = remain % 60
    buttonText = `재발송 (${min}:${sec.toString().padStart(2, '0')})`
  }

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
          {!isEmailValid && shippingInfo.email && (
            <div className="text-error caption1">
              이메일 주소를 정확하게 입력해주세요
            </div>
          )}
          <Button
            size="md"
            className="w-max-full w-full whitespace-nowrap px-6 py-3"
            onClick={handleTestEmail}
            disabled={isButtonDisabled}
          >
            {buttonText}
          </Button>
        </div>
        <div className="text-blue-primary caption1">
          테스트 메일을 발송해서 메일이 잘 왔는지 꼭 확인해주세요!
        </div>
      </div>
      {toastOpen && (
        <div
          className="fixed bottom-20 left-1/2 z-[9999] flex -translate-x-1/2 items-center justify-center rounded-3xl bg-black/60 px-8 py-2 text-white body2"
          style={{ minWidth: 220, textAlign: 'center' }}
        >
          테스트 메일을 발송했어요!
        </div>
      )}
    </>
  )
}
