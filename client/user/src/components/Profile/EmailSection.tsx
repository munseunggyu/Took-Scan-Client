'use client'

import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import { Icon, InputField, TitleLabel } from '@tookscan/components'
import { validateEmail } from '@tookscan/utils'
import { debounce } from 'lodash'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useFormContext } from 'react-hook-form'

export function EmailSection({
  value: propValue,
  onChange: propOnChange,
  onEmailTested,
  isEditable = true,
}: {
  value?: string
  onChange?: (value: string) => void
  onEmailTested?: (isTested: boolean) => void
  isEditable?: boolean
}) {
  const form = useFormContext<ShippingInfoType>()
  const email = propValue ?? form?.watch?.('email')
  const setValue = propOnChange ?? ((v: string) => form?.setValue?.('email', v))
  const [isEditing, setIsEditing] = useState(!isEditable)

  // 이메일 유효성 검사 API 호출을 위한 debounce 함수
  const debouncedTestEmail = useMemo(
    () =>
      debounce(async (email: string) => {
        if (validateEmail(email)) {
          onEmailTested?.(true)
        } else {
          debouncedTestEmail.cancel()
          onEmailTested?.(false)
        }
      }, 1000),
    [onEmailTested]
  )

  useEffect(() => {
    if (email && validateEmail(email)) {
      debouncedTestEmail(email)
    } else {
      debouncedTestEmail.cancel()
      onEmailTested?.(false)
    }
    return () => {
      debouncedTestEmail.cancel()
    }
  }, [email, debouncedTestEmail, onEmailTested])

  const isEmailValid = validateEmail(email || '')

  const handleEditToggle = () => {
    if (isEditable) {
      setIsEditing((prev) => !prev)
    }
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newEmail = e.target.value
    setValue(newEmail)
  }

  return (
    <>
      <TitleLabel
        size="lg"
        title="이메일"
        description={
          <span className="flex w-full items-center justify-between">
            PDF를 받을 이메일 주소에요.
            {isEditable && (
              <button type="button" onClick={handleEditToggle}>
                <span className="btn1 text-text-alternative underline">
                  수정
                </span>
              </button>
            )}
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
        </div>
      </div>
    </>
  )
}
