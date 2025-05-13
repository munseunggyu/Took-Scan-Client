'use client'

import { useSignValidation } from '@/hooks/useSignValidation'
import { Button, InputField } from '@tookscan/components'
import ValidationInput from '@tookscan/components/ValidationInput'
import { useFormContext } from 'react-hook-form'
import type { SignupFormData } from '../JoinForm'

interface CredentialsProps {
  onComplete: () => void
}

export const Credentials = ({ onComplete }: CredentialsProps) => {
  const { register, setValue, handleSubmit } = useFormContext<SignupFormData>()

  const {
    idValidationMessage,
    doPasswordsMatch,
    isFormValid,
    idValidationList,
    pwValidationList,
    pwValidationMessage,
  } = useSignValidation()

  return (
    <form onSubmit={handleSubmit(onComplete)} className="flex w-full flex-col">
      <div className="space-y-4">
        <ValidationInput
          id="serialId"
          {...register('serialId', {
            onChange: (e) => {
              const filtered = e.target.value.replace(/[^a-z0-9]/g, '')
              setValue('serialId', filtered)
            },
          })}
          pattern="[a-z0-9]*"
          allValidTxt={idValidationMessage.success}
          validationList={idValidationList}
          placeholder="아이디"
          aria-label="아이디 입력"
          aria-describedby="id-validation-message"
          type="simple"
          errTxt={idValidationMessage.error}
        />

        <ValidationInput
          id="password"
          {...register('password', {
            onChange: (e) => {
              let val = e.target.value
              val = val.replace(/\s+/g, '')
              setValue('password', val)
            },
          })}
          allValidTxt={pwValidationMessage.success}
          validationList={pwValidationList}
          placeholder="비밀번호 입력"
          type="password"
          errTxt={pwValidationMessage.error}
        />

        <InputField
          id="confirmPassword"
          type="password"
          placeholder="비밀번호 확인"
          {...register('confirmPassword')}
          readOnly={!pwValidationMessage.success}
        />
        <p className="text-error caption1 !mt-1 px-1 py-0.5">
          {doPasswordsMatch === 2 ? '비밀번호가 일치하지 않습니다.' : '\u00A0'}
        </p>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="mt-8 w-full"
        disabled={!isFormValid}
      >
        가입하기
      </Button>
    </form>
  )
}
