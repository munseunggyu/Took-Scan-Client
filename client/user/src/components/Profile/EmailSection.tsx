'use client'

import { testEmail, testedEmail } from '@/api'
import type { ShippingInfo } from '@/types/book'
import { INITIAL_SHIPPING_INFO } from '@/types/book'
import { Button, Icon, InputField, TitleLabel } from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import { validateEmail } from '@tookscan/utils'
import { debounce } from 'lodash'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useFormContext } from 'react-hook-form'

interface EmailSectionProps {
  shippingInfo: ShippingInfo
  handleChange: (key: keyof ShippingInfo, value: string) => void
  onEmailTested: (isTested: boolean) => void
  isSameAsDefault: boolean
  onEditClick: () => void
  defaultInfo: ShippingInfo
  hideEditButton?: boolean
}

export function EmailSection({
  onEmailTested,
}: {
  onEmailTested?: (isTested: boolean) => void
}) {
  const { watch, setValue } = useFormContext<ShippingInfo>()
  const email = watch('email')
  const [isEditing, setIsEditing] = useState(false)
  const [testEmailCount, setTestEmailCount] = useState(0)
  const [cooldown, setCooldown] = useState(0)
  const [blockUntil, setBlockUntil] = useState<number | null>(null)
  const [isTested, setIsTested] = useState(false)
  const { showToast } = useToast()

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
          const tested = res?.data?.is_sent === true
          setIsTested(tested)
          onEmailTested?.(tested)
        } else {
          setIsTested(false)
          onEmailTested?.(false)
        }
      }, 3000),
    [onEmailTested]
  )

  useEffect(() => {
    if (email && validateEmail(email)) {
      debouncedTestEmail(email)
    } else {
      setIsTested(false)
      debouncedTestEmail.cancel()
      onEmailTested?.(false)
    }
    return () => {
      debouncedTestEmail.cancel()
    }
  }, [email, debouncedTestEmail, onEmailTested])

  const isEmailValid = validateEmail(email || '')
  const isBlocked = !!(blockUntil && blockUntil > Date.now())
  const isButtonDisabled = !isEmailValid || isBlocked || cooldown > 0

  const handleEditToggle = () => {
    setIsEditing((prev) => !prev)
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newEmail = e.target.value
    setValue('email', newEmail)
  }

  const handleTestEmail = useCallback(async () => {
    const next = Math.min(testEmailCount + 1, 3)
    setTestEmailCount(next)
    if (next <= 2) {
      setCooldown(10)
      showToast('테스트 메일을 발송했어요!')
    } else {
      setBlockUntil(Date.now() + 10 * 60 * 1000)
      showToast(
        '중복 오류를 방지하기 위해 잠시 쉬어가요.\n10분 후에 테스트 메일을 보낼 수 있어요.'
      )
    }
    try {
      await testEmail(email || '')
      setIsTested(true)
      onEmailTested?.(true)
    } catch {
      setIsTested(false)
      onEmailTested?.(false)
    }
  }, [email, showToast, testEmailCount, onEmailTested])

  let buttonText =
    testEmailCount === 0 ? '테스트 메일 발송' : '테스트 메일 재발송'
  if (isBlocked) {
    const remain = Math.ceil((blockUntil! - Date.now()) / 1000)
    const min = Math.floor(remain / 60)
    const sec = remain % 60
    buttonText = `${min}분 ${sec}초 후에 다시 시도해주세요`
  }

  return (
    <>
      <TitleLabel
        size="lg"
        title="이메일"
        description={
          <span className="flex w-full items-center justify-between">
            PDF를 받을 이메일 주소에요.
            <button type="button" onClick={handleEditToggle}>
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
      <div className="flex w-full flex-col gap-2">
        <div className="flex flex-col gap-2">
          <InputField
            type="text"
            value={email ?? ''}
            onChange={handleEmailChange}
            placeholder="email@example.com"
            readOnly={!isEditing}
            className="max-w-full"
          />
          {!isEmailValid && email && (
            <div className="text-error caption1">
              이메일 주소를 정확하게 입력해주세요
            </div>
          )}
          <Button
            size="md"
            variant="secondary"
            className="w-max-full h-[2.875rem] w-full whitespace-nowrap px-6 py-3"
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
    </>
  )
}
