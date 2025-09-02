'use client'

import { Button, InputField } from '@tookscan/components'
import { formatPhone } from '@tookscan/utils'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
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
  clearVerificationError: (code: string) => void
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
  clearVerificationError,
}: AuthConsentProps) => {
  const router = useRouter()
  const {
    control,
    setValue,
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

  useEffect(() => {
    clearVerificationError(verificationCode)
  }, [clearVerificationError, verificationCode])

  return (
    <form
      onSubmit={handleSubmit(onComplete)}
      className="flex flex-1 flex-col justify-between"
    >
      <div className="flex w-full flex-col gap-4">
        {/* 입력 필드 */}
        <div className="flex flex-col gap-2 lg:gap-4">
          <Controller
            name="username"
            control={control}
            rules={{ required: true, minLength: 2, maxLength: 10 }}
            render={({ field }) => (
              <InputField
                {...field}
                id="username"
                type="text"
                placeholder="이름 입력"
                required
                minLength={2}
                maxLength={10}
                readOnly={isVerificationSent}
                onChange={(e) => {
                  const value = e.target.value
                  // 천지인 ㆍ ᆢ 문자를 위해 \u318D\u119E\u11A2 유니코드 추가
                  const filteredValue = value.replace(
                    /[^ㄱ-ㅎㅏ-ㅣ가-힣a-zA-Z0-9\u318D\u119E\u11A2]/g,
                    ''
                  )
                  field.onChange(filteredValue)
                }}
              />
            )}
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
        <div className="flex flex-col gap-5 lg:flex-row-reverse">
          <Button
            type="button"
            variant="secondary"
            size="md"
            className="w-full whitespace-nowrap lg:w-max"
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
                  suffixColor: 'text-blue-primary',
                })}
                disabled={!isVerificationSent || isVerificationExpired}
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
      </div>

      {/* 다음 버튼 */}
      <div className="mt-4 flex justify-center gap-2">
        <Button
          type="button"
          variant="secondary"
          className="mt-5 hidden w-[200px] lg:block"
          onClick={router.back}
        >
          취소
        </Button>
        <Button
          type="submit"
          variant="primary"
          disabled={
            !verify.next ||
            isVerificationExpired ||
            !!errors.verificationCode ||
            !!verificationError
          }
          className="mt-5 w-full lg:w-[200px]"
        >
          {isEasyLogin ? '확인' : '다음'}
        </Button>
      </div>
    </form>
  )
}
