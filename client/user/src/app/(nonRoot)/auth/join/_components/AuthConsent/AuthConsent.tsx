'use client'

import { Button, InputField } from '@tookscan/components'
import { formatPhone } from '@tookscan/utils'
import { Controller, useFormContext } from 'react-hook-form'
import {
  verifyAuthcode,
  verifyPhone,
  verifyUsername,
} from '../../_utils/validate'
import type { SignupFormData } from '../JoinForm'
import SignupTerms from './SignupTerms'

interface AuthConsentProps {
  isEasyLogin: boolean
  onComplete: () => void
  verificationError: string | null
  isVerificationSent: boolean
  verificationTimer: string
  isVerificationExpired: boolean
  isBlocked: boolean
  isCooldown: boolean
  sendVerification: (username: string, phone: string) => void
  resendCode: (username: string, phone: string) => void
}

export const AuthConsent = ({
  isEasyLogin,
  onComplete,
  verificationError,
  isVerificationSent,
  verificationTimer,
  isVerificationExpired,
  isBlocked,
  isCooldown,
  sendVerification,
  resendCode,
}: AuthConsentProps) => {
  const {
    control,
    setValue,
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useFormContext<SignupFormData>()

  const username = watch('username')
  const phone = watch('phone').replace(/\D/g, '')
  const verificationCode = watch('verificationCode')
  const joinTerms1 = watch('joinTerms1')
  const joinTerms2 = watch('joinTerms2')
  const joinTerms3 = watch('joinTerms3')

  const handleResend = () => {
    resendCode(username, phone)
    setValue('verificationCode', '')
  }

  const handleSendAuthCode = () => {
    if (isVerificationSent) {
      handleResend()
    } else {
      sendVerification(username, phone)
      setValue('verificationCode', '')
    }
  }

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

  return (
    <form
      onSubmit={handleSubmit(onComplete)}
      className="flex flex-1 flex-col justify-between"
    >
      <div className="flex w-full flex-col gap-4">
        {/* 입력 필드 */}
        <div className="flex flex-col gap-2 lg:gap-4">
          <InputField
            id="username"
            type="text"
            placeholder="이름 입력"
            required
            {...register('username')}
            readOnly={isVerificationSent}
          />
          <Controller
            name="phone"
            control={control}
            render={({ field: { onChange, ...field } }) => (
              <InputField
                {...field}
                id="phone"
                type="tel"
                placeholder="휴대폰 번호 입력"
                inputMode="numeric"
                required
                onChange={(e) => {
                  const formatted = formatPhone(e.target.value)
                  onChange(formatted)
                }}
                readOnly={isVerificationSent}
              />
            )}
          />
        </div>

        <SignupTerms disabled={isVerificationSent} />
        <Button
          type="button"
          variant="primary"
          size="md"
          className="w-full"
          onClick={handleSendAuthCode}
          disabled={!verify.certification || isCooldown || isBlocked}
        >
          인증번호 {isVerificationSent ? '재발송' : '발송'}
        </Button>

        <Controller
          name="verificationCode"
          control={control}
          render={({ field: { onChange, ...field } }) => (
            <InputField
              {...field}
              placeholder="인증번호 입력"
              inputMode="numeric"
              maxLength={6}
              required
              {...(isVerificationSent && {
                suffix: verificationTimer,
              })}
              disabled={!isVerificationExpired}
              error={
                !!errors.verificationCode ||
                !!verificationError ||
                isVerificationExpired
              }
              errorMessage={
                isVerificationExpired
                  ? '입력할 수 있는 시간이 지났어요. 인증번호를 다시 발송해주세요.'
                  : verificationError || errors.verificationCode?.message
              }
              onChange={(e) => {
                const filtered = e.target.value.replace(/\D/g, '')
                const limited = filtered.slice(0, 6)
                onChange(limited)
              }}
            />
          )}
        />
      </div>

      {/* 다음 버튼 */}
      <div className="mt-4">
        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={
            !verify.next ||
            isVerificationExpired ||
            !!errors.verificationCode ||
            !!verificationError
          }
          className="mt-5 w-full"
        >
          {isEasyLogin ? '확인' : '다음'}
        </Button>
      </div>
    </form>
  )
}
