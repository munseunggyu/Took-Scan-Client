'use client'

import { testEmail, testedEmail } from '@/api'
import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import { INITIAL_SHIPPING_INFO } from '@/types/book'
import { Button, Icon, InputField, TitleLabel } from '@tookscan/components'
import { validateEmail } from '@tookscan/utils'
import { debounce } from 'lodash'
import { useCallback, useEffect, useMemo, useState } from 'react'

interface EmailSectionProps {
  shippingInfo: ShippingInfoType
  handleChange: (key: keyof ShippingInfoType, value: string) => void
  onEmailTested: (isTested: boolean) => void
  isSameAsDefault: boolean
  onEditClick: () => void
  defaultInfo: ShippingInfoType
  hideEditButton?: boolean
}

export function EmailSection({
  shippingInfo = INITIAL_SHIPPING_INFO,
  handleChange,
  onEmailTested,
  isSameAsDefault,
  onEditClick,
  defaultInfo,
  hideEditButton = false,
}: EmailSectionProps) {
  const [isEditing, setIsEditing] = useState(
    isSameAsDefault && !defaultInfo?.email
  )
  const [testEmailCount, setTestEmailCount] = useState(0)
  const [cooldown, setCooldown] = useState(0)
  const [blockUntil, setBlockUntil] = useState<number | null>(null)
  const [toastOpen, setToastOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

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
        if (blockUntil <= Date.now()) {
          setBlockUntil(null)
          setTestEmailCount(0)
        }
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [blockUntil])

  // 이메일 유효성 검사 API 호출을 위한 debounce 함수
  const debouncedTestEmail = useMemo(
    () =>
      debounce(async (email: string) => {
        if (validateEmail(email)) {
          const res = await testedEmail(email)
          onEmailTested(res?.data?.is_sent === true)
        } else {
          onEmailTested(false)
        }
      }, 3000),
    [onEmailTested]
  )

  useEffect(() => {
    const email = shippingInfo?.email || ''
    if (email && validateEmail(email)) {
      debouncedTestEmail(email)
    } else {
      onEmailTested(false)
      debouncedTestEmail.cancel() // 유효하지 않은 경우 진행 중인 debounce 취소
    }

    return () => {
      debouncedTestEmail.cancel()
    }
  }, [shippingInfo?.email, debouncedTestEmail, onEmailTested])

  const isEmailValid = validateEmail(shippingInfo?.email || '')
  const isBlocked = !!(blockUntil && blockUntil > Date.now())
  const isButtonDisabled = !isEmailValid || isBlocked || cooldown > 0

  const handleEditToggle = () => {
    setIsEditing((prev) => !prev)
    if (!isEditing && isSameAsDefault) {
      onEditClick()
    }
  }

  // 이메일이 회원정보와 동일한지 체크
  useEffect(() => {
    if (
      !isSameAsDefault &&
      shippingInfo?.email === shippingInfo?.defaultEmail
    ) {
      onEditClick()
    }
  }, [
    shippingInfo?.email,
    shippingInfo?.defaultEmail,
    isSameAsDefault,
    onEditClick,
  ])

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newEmail = e.target.value
    handleChange('email', newEmail)
    if (isSameAsDefault && newEmail !== shippingInfo?.defaultEmail) {
      onEditClick()
    }
  }

  const handleTestEmail = useCallback(async () => {
    setTestEmailCount((prev) => {
      const next = Math.min(prev + 1, 3)
      if (next <= 2) {
        setCooldown(10)
        setToastMessage('테스트 메일을 발송했어요!')
        setToastOpen(true)
        setTimeout(() => setToastOpen(false), 2000)
      } else {
        setBlockUntil(Date.now() + 10 * 60 * 1000)
        setToastMessage(
          '중복 오류를 방지하기 위해 잠시 쉬어가요.\n10분 후에 테스트 메일을 보낼 수 있어요.'
        )
        setToastOpen(true)
        setTimeout(() => setToastOpen(false), 2000)
      }
      return next
    })
    try {
      await testEmail(shippingInfo?.email || '')
      onEmailTested(true)
    } catch {
      onEmailTested(false)
    }
  }, [shippingInfo?.email, onEmailTested])

  let buttonText =
    testEmailCount === 0 ? '테스트 메일 발송' : '테스트 메일 재발송'
  if (isBlocked) {
    const remain = Math.ceil((blockUntil! - Date.now()) / 1000)
    const min = Math.floor(remain / 60)
    const sec = remain % 60
    buttonText = `${min}분 ${sec}초 후에 다시 시도해주세요`
  }

  useEffect(() => {
    if (isSameAsDefault) {
      if (!defaultInfo?.email) setIsEditing(true)
      else setIsEditing(false)
    }
  }, [isSameAsDefault, defaultInfo?.email])

  useEffect(() => {
    if (hideEditButton) {
      setIsEditing(true)
    }
  }, [hideEditButton])

  return (
    <>
      <TitleLabel
        size="lg"
        title="이메일"
        description={
          <span className="flex w-full items-center justify-between">
            PDF를 받을 이메일 주소에요.
            {!hideEditButton && (
              <button onClick={handleEditToggle}>
                <Icon
                  id="modify"
                  width={15}
                  height={15}
                  className="flex text-gray-500"
                />
              </button>
            )}
          </span>
        }
      />
      <div className="flex w-full flex-col gap-2">
        <div className="flex flex-col gap-2">
          <InputField
            type="simple"
            value={shippingInfo?.email ?? ''}
            onChange={handleEmailChange}
            placeholder="email@example.com"
            readOnly={!isEditing}
            className="max-w-full"
          />
          {!isEmailValid && shippingInfo?.email && (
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
          className="body2 fixed bottom-20 left-1/2 z-[9999] flex w-fit -translate-x-1/2 items-center justify-center rounded-3xl bg-black/60 px-8 py-2 text-white"
          style={{
            textAlign: 'center',
            whiteSpace: 'pre',
          }}
        >
          {toastMessage}
        </div>
      )}
    </>
  )
}
