/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable max-lines */
'use client'

import { useSignValidation } from '@/hooks/useSignValidation'
import { sanitizeInput } from '@/utils/validation'
import { Button, InputField } from '@tookscan/components'
import { Controller, useFormContext } from 'react-hook-form'
import type { SignupFormData } from '../JoinForm'

interface ValidationIndicatorProps {
  validations: Array<{
    text: string
    isValid: boolean | null
  }>
}

export const ValidationIndicator = ({
  validations,
}: ValidationIndicatorProps) => {
  return (
    <div className="mt-2 text-sm">
      {validations.map((validation, index) => (
        <span key={index}>
          <span
            className={
              validation.isValid === null
                ? 'text-black'
                : validation.isValid
                  ? 'text-blue-500'
                  : 'text-red-500'
            }
          >
            {validation.text}
          </span>
          {index < validations.length - 1 && <span className="mx-2">•</span>}
        </span>
      ))}
    </div>
  )
}

interface CredentialsProps {
  onComplete: () => void
}

export const Credentials = ({ onComplete }: CredentialsProps) => {
  const { control, watch, handleSubmit } = useFormContext<SignupFormData>()

  const serialId = watch('serialId', '')
  const password = watch('password', '')
  const confirmPassword = watch('confirmPassword', '')

  const {
    usernameValidation,
    passwordValidation,
    passwordConfirmEnabled,
    isFormValid,
    isUsernameValid,
    isConfirmPasswordValid,
  } = useSignValidation(serialId, password, confirmPassword)

  // 아이디 유효성 검사 상태
  const usernameValidations = [
    {
      text: '6~20자',
      isValid: serialId ? usernameValidation.length : null,
    },
    {
      text: '영문, 숫자',
      isValid: serialId ? usernameValidation.alphanumeric : null,
    },
  ]

  // 비밀번호 유효성 검사 상태
  const passwordValidations = [
    {
      text: '8~20자',
      isValid: password ? passwordValidation.length : null,
    },
    {
      text: '영문, 숫자',
      isValid: password ? passwordValidation.alphanumeric : null,
    },
    {
      text: '특수문자',
      isValid: password ? passwordValidation.hasSpecialChar : null,
    },
  ]

  // 비밀번호 에러 메시지 결정
  const getPasswordErrorMessage = () => {
    if (!password) return undefined
    if (!passwordValidation.notSameAsUsername)
      return '아이디와 동일한 비밀번호는 사용할 수 없어요.'
    if (!passwordValidation.noConsecutive)
      return '연속된 문자는 사용할 수 없어요.'
    if (!passwordValidation.noRepeated) return '동일한 문자는 사용할 수 없어요.'
    return undefined
  }

  // 아이디 필드 상태 결정
  const getUsernameFieldState = (fieldState: any) => {
    // 1순위: 폼 에러
    if (fieldState.error) {
      return {
        error: true,
        errorMessage: fieldState.error.message,
        success: false,
        successMessage: undefined,
        showValidation: false,
      }
    }

    // 2순위: 성공 메시지
    if (isUsernameValid) {
      return {
        error: false,
        errorMessage: undefined,
        success: true,
        successMessage: '사용할 수 있는 아이디입니다.',
        showValidation: false,
      }
    }

    // 3순위: 유효성 표시
    return {
      error: false,
      errorMessage: undefined,
      success: false,
      successMessage: undefined,
      showValidation: true,
    }
  }

  // 비밀번호 필드 상태 결정
  const getPasswordFieldState = (fieldState: any) => {
    const customError = getPasswordErrorMessage()

    // 1순위: 폼 에러 또는 커스텀 에러
    if (fieldState.error || customError) {
      return {
        error: true,
        errorMessage: fieldState.error?.message || customError,
        success: false,
        successMessage: undefined,
        showValidation: false,
      }
    }

    // 2순위: 유효성 표시 (비밀번호는 성공 메시지 없음)
    return {
      error: false,
      errorMessage: undefined,
      success: false,
      successMessage: undefined,
      showValidation: true,
    }
  }

  // 비밀번호 확인 필드 상태 결정
  const getConfirmPasswordFieldState = (fieldState: any) => {
    // 1순위: 폼 에러
    if (fieldState.error) {
      return {
        error: true,
        errorMessage: fieldState.error.message,
        success: false,
        successMessage: undefined,
        showValidation: false,
      }
    }

    // 2순위: 성공 메시지
    if (isConfirmPasswordValid) {
      return {
        error: false,
        errorMessage: undefined,
        success: true,
        successMessage: '비밀번호가 일치합니다.',
        showValidation: false,
      }
    }

    // 3순위: 기본 상태 (유효성 표시 없음)
    return {
      error: false,
      errorMessage: undefined,
      success: false,
      successMessage: undefined,
      showValidation: false,
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onComplete)}
      className="flex flex-1 flex-col justify-between"
    >
      <div className="space-y-4">
        <Controller
          name="serialId"
          control={control}
          // rules={{
          //   required: '아이디를 입력해주세요',
          //   validate: (value) => {
          //     if (!usernameValidation.isValid && value) {
          //       return '영문과 숫자를 모두 포함해야 합니다'
          //     }
          //     return true
          //   },
          // }}
          render={({ field, fieldState }) => {
            const fieldDisplayState = getUsernameFieldState(fieldState)
            return (
              <>
                <InputField
                  id="serialId"
                  type="text"
                  maxLength={20}
                  label="아이디"
                  placeholder="아이디를 입력하세요"
                  autoComplete="serialId"
                  error={fieldDisplayState.error}
                  errorMessage={fieldDisplayState.errorMessage}
                  success={fieldDisplayState.success}
                  successMessage={fieldDisplayState.successMessage}
                  {...field}
                  onChange={(e) => {
                    const sanitized = sanitizeInput(e.target.value, 'serialId')
                    field.onChange(sanitized)
                  }}
                />
                {fieldDisplayState.showValidation && (
                  <ValidationIndicator validations={usernameValidations} />
                )}
              </>
            )
          }}
        />
        {/* <ValidationInput
          id="serialId"
          {...register('serialId', {
            onChange: (e) => {
              const filtered = e.target.value.replace(/[^a-z0-9]/g, '')
              setValue('serialId', filtered)
            },
          })}
          maxLength={20}
          pattern="[a-z0-9]*"
          allValidTxt={idValidationMessage.success}
          validationList={idValidationList}
          placeholder="아이디 입력"
          aria-label="아이디 입력"
          aria-describedby="id-validation-message"
          type="text"
          errTxt={idValidationMessage.error}
        /> */}

        <Controller
          name="password"
          control={control}
          rules={{
            required: '비밀번호를 입력해주세요',
          }}
          render={({ field, fieldState }) => {
            const fieldDisplayState = getPasswordFieldState(fieldState)
            return (
              <>
                <InputField
                  id="password"
                  type="password"
                  maxLength={20}
                  label="비밀번호"
                  placeholder="비밀번호를 입력하세요"
                  autoComplete="new-password"
                  error={fieldDisplayState.error}
                  errorMessage={fieldDisplayState.errorMessage}
                  success={fieldDisplayState.success}
                  successMessage={fieldDisplayState.successMessage}
                  {...field}
                />
                {fieldDisplayState.showValidation && (
                  <ValidationIndicator validations={passwordValidations} />
                )}
              </>
            )
          }}
        />
        {/* <ValidationInput
          id="password"
          {...register('password', {
            onChange: (e) => {
              let val = e.target.value
              val = val.replace(/\s+/g, '')
              setValue('password', val)
            },
          })}
          maxLength={20}
          allValidTxt={pwValidationMessage.success}
          validationList={pwValidationList}
          placeholder="비밀번호 입력"
          type="password"
          errTxt={pwValidationMessage.error}
        /> */}

        <Controller
          name="confirmPassword"
          control={control}
          rules={{
            required: passwordConfirmEnabled
              ? '비밀번호 확인을 입력해주세요'
              : false,
            validate: (value) => {
              if (passwordConfirmEnabled && value !== password) {
                return '비밀번호가 일치하지 않습니다.'
              }
              return true
            },
          }}
          render={({ field, fieldState }) => {
            const fieldDisplayState = getConfirmPasswordFieldState(fieldState)
            return (
              <InputField
                id="confirmPassword"
                type="password"
                maxLength={20}
                label="비밀번호 확인"
                placeholder="비밀번호를 다시 입력하세요"
                autoComplete="new-password"
                disabled={!passwordConfirmEnabled}
                error={fieldDisplayState.error}
                errorMessage={fieldDisplayState.errorMessage}
                success={fieldDisplayState.success}
                successMessage={fieldDisplayState.successMessage}
                {...field}
              />
            )
          }}
        />
        {/* <InputField
          id="confirmPassword"
          type="password"
          placeholder="비밀번호 확인"
          maxLength={20}
          {...register('confirmPassword')}
          readOnly={!pwValidationMessage.success}
        />
        <p className="text-error caption1 !mt-1 px-1 py-0.5">
          {doPasswordsMatch === 2 ? '비밀번호가 일치하지 않습니다.' : '\u00A0'}
        </p> */}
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
