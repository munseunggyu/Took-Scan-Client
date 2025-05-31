'use client'

import { useMutation } from '@tanstack/react-query'
import { sendAuthCode } from '@tookscan/api'
import { Button, InputField } from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import { useTimer } from '@tookscan/hooks/useTimer'
import type { ErrorRes, SendAuthCodeRes } from '@tookscan/types'
import { formatPhone } from '@tookscan/utils'
import { useEffect, useState } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import {
  verifyAuthcode,
  verifyPhone,
  verifyUsername,
} from '../../_utils/validate'
import type { SignupFormData } from '../JoinForm'
import SignupTerms from './SignupTerms'

const AUTH_CODE_TIMEOUT = 180 // 3 minutes

interface AuthConsentProps {
  isEasyLogin: boolean
  onComplete: () => void
}

export const AuthConsent = ({ isEasyLogin, onComplete }: AuthConsentProps) => {
  const [isAuthCodeInputEnabled, setAuthCodeInputEnabled] = useState(false)
  const { timeLeft, startTimer, formattedTime } = useTimer(AUTH_CODE_TIMEOUT)

  const { control, register, watch, handleSubmit } =
    useFormContext<SignupFormData>()
  const { showToast } = useToast()

  const username = watch('username')
  const phone = watch('phone')
  const verificationCode = watch('verificationCode')
  const joinTerms1 = watch('joinTerms1')
  const joinTerms2 = watch('joinTerms2')
  const joinTerms3 = watch('joinTerms3')

  const requiredAllChecked = joinTerms1 && joinTerms2 && joinTerms3

  const verify = {
    certification:
      verifyUsername(username) && verifyPhone(phone) && requiredAllChecked,
    next:
      verifyUsername(username) &&
      verifyPhone(phone) &&
      requiredAllChecked &&
      verifyAuthcode(verificationCode),
  }

  const { mutateAsync: sendAuth } = useMutation<SendAuthCodeRes, ErrorRes>({
    mutationKey: ['sendAuthCode'],
    mutationFn: () => sendAuthCode(username, phone),
    onSuccess: () => {
      startTimer() // 타이머 시작
      showToast('인증번호가 발송되었습니다.', 'success', 'check')
      return true
    },
    onError: (err) => {
      showToast(err.error.message, 'error', 'warning-2')
      return false
    },
  })

  useEffect(() => {
    if (timeLeft <= 0) {
      setAuthCodeInputEnabled(false)
    }
  }, [timeLeft])

  return (
    <form
      onSubmit={handleSubmit(onComplete)}
      className="flex w-full flex-col gap-4"
    >
      {/* 입력 필드 */}
      <div className="flex flex-col gap-2 lg:gap-4">
        <InputField
          id="username"
          type="text"
          placeholder="이름"
          {...register('username')}
          disabled={isAuthCodeInputEnabled}
        />
        <Controller
          name="phone"
          control={control}
          render={({ field: { onChange, ...field } }) => (
            <InputField
              {...field}
              id="phone"
              type="tel"
              placeholder="전화번호"
              inputMode="numeric"
              onChange={(e) => {
                const formatted = formatPhone(e.target.value)
                onChange(formatted)
              }}
              disabled={isAuthCodeInputEnabled}
            />
          )}
        />
      </div>

      <SignupTerms disabled={isAuthCodeInputEnabled} />
      <Button
        type="button"
        variant="primary"
        size="md"
        className="w-full"
        onClick={() => {
          sendAuth()
          setAuthCodeInputEnabled(true)
        }}
        disabled={!verify.certification}
      >
        인증번호 발송
      </Button>

      <Controller
        name="verificationCode"
        control={control}
        render={({ field: { onChange, ...field } }) => (
          <InputField
            {...field}
            placeholder="인증번호"
            inputMode="numeric"
            maxLength={6}
            suffix={isAuthCodeInputEnabled ? formattedTime : ''}
            onChange={(e) => {
              const filtered = e.target.value.replace(/\D/g, '')
              const limited = filtered.slice(0, 6)
              onChange(limited)
            }}
          />
        )}
      />

      {/* 다음 버튼 */}
      <Button
        type="submit"
        variant="primary"
        size="md"
        disabled={!verify.next}
        className="mt-4 w-full"
      >
        {isEasyLogin ? '가입 하기' : '다음'}
      </Button>
    </form>
  )
}
