/* eslint-disable max-lines */
'use client'

import Dropdown from '@/app/_components/Dropdown'
import { useSignValidation } from '@/hooks/useSignValidation'
import { sanitizeInput } from '@/utils/validation'
import { Button, Icon, InputField, Radio } from '@tookscan/components'
import clsx from 'clsx'
import type { ControllerFieldState } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'
import type { SignupFormData } from '../JoinForm'

interface ValidationIndicatorProps {
  validations: Array<{
    text: string
    isValid: boolean | null
  }>
}

const ValidationIndicator = ({ validations }: ValidationIndicatorProps) => {
  return (
    <div className="flex items-center gap-4">
      {validations.map((validation, index) => (
        <div
          key={index}
          className={clsx('flex items-center gap-1', {
            'text-blue-primary': validation.isValid,
            'text-error': validation.isValid === false,
            'text-text-disable': validation.isValid === null,
          })}
        >
          <Icon id="check" width={12} height={12} />
          <span className="caption1">{validation.text}</span>
        </div>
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
  const gender = watch('gender', 'MALE')
  const birthYear = watch('birthYear', '')
  const birthMonth = watch('birthMonth', '')
  const birthDay = watch('birthDay', '')

  const {
    usernameValidation,
    passwordValidation,
    passwordConfirmEnabled,
    isFormValid: baseFormValid,
    isUsernameValid,
  } = useSignValidation(serialId, password, confirmPassword)

  // 전체 폼 유효성 검사 (성별과 생년월일 포함)
  const isFormValid =
    baseFormValid && gender && birthYear && birthMonth && birthDay

  // 아이디 유효성 검사 상태
  const usernameValidations = [
    {
      text: '6~20자',
      isValid: serialId ? usernameValidation.length : null,
    },
    {
      text: '영문',
      isValid: serialId ? usernameValidation.hasAlpha : null,
    },
    {
      text: '숫자',
      isValid: serialId ? usernameValidation.hasNumber : null,
    },
  ]

  // 비밀번호 유효성 검사 상태
  const passwordValidations = [
    {
      text: '8~20자',
      isValid: password ? passwordValidation.length : null,
    },
    {
      text: '영문',
      isValid: password ? passwordValidation.hasAlpha : null,
    },
    {
      text: '숫자',
      isValid: password ? passwordValidation.hasNumber : null,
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
      return '연속된 문자는 사용할 수 없어요. (ex. 12345,abcde 등)'
    if (!passwordValidation.noRepeated)
      return '동일한 문자는 사용할 수 없어요. (ex. 11111, aaaaa 등)'
    return undefined
  }

  // 아이디 필드 상태 결정
  const getUsernameFieldState = () => {
    // 1순위: 폼 에러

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
  const getPasswordFieldState = () => {
    const customError = getPasswordErrorMessage()
    // 1순위: 폼 에러 또는 커스텀 에러
    if (customError) {
      return {
        error: true,
        errorMessage: customError,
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
  const getConfirmPasswordFieldState = (fieldState: ControllerFieldState) => {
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
      <div className="space-y-2">
        <Controller
          name="serialId"
          control={control}
          rules={{ required: true }}
          render={({ field }) => {
            const fieldDisplayState = getUsernameFieldState()
            return (
              <>
                <InputField
                  id="serialId"
                  type="text"
                  maxLength={20}
                  placeholder="아이디 입력"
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

        <Controller
          name="password"
          control={control}
          rules={{ required: true }}
          render={({ field }) => {
            const fieldDisplayState = getPasswordFieldState()
            return (
              <>
                <InputField
                  id="password"
                  type="password"
                  maxLength={20}
                  placeholder="비밀번호 입력"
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

        <Controller
          name="confirmPassword"
          control={control}
          rules={{
            required: passwordConfirmEnabled ? true : false,
            validate: (value) => {
              if (passwordConfirmEnabled && value !== password) {
                return '비밀번호를 동일하게 입력해 주세요.'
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
                placeholder="비밀번호 확인"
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

        {/* 성별 선택 */}
        <div className="space-y-2 pt-5">
          <h3 className="h3 text-text-normal">성별</h3>
          <div className="flex gap-4">
            <Controller
              name="gender"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <Radio
                  label="남자"
                  value="MALE"
                  checked={field.value === 'MALE'}
                  onChange={(e) => field.onChange(e.target.value)}
                />
              )}
            />
            <Controller
              name="gender"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <Radio
                  label="여자"
                  value="FEMALE"
                  checked={field.value === 'FEMALE'}
                  onChange={(e) => field.onChange(e.target.value)}
                />
              )}
            />
          </div>
        </div>

        {/* 생년월일 선택 */}
        <div className="space-y-2 pt-5">
          <h3 className="h3 text-text-normal">생년월일</h3>
          <div className="flex gap-2">
            <Controller
              name="birthYear"
              control={control}
              rules={{ required: true }}
              render={({ field }) => {
                const currentYear = new Date().getFullYear()
                const startYear = 1900
                const yearRange = currentYear - startYear + 1
                return (
                  <Dropdown
                    options={Array.from({ length: yearRange }, (_, i) => ({
                      label: `${currentYear - i}년`,
                      value: `${currentYear - i}`,
                    }))}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="년"
                  />
                )
              }}
            />
            <Controller
              name="birthMonth"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <Dropdown
                  options={Array.from({ length: 12 }, (_, i) => ({
                    label: `${i + 1}월`,
                    value: `${i + 1}`.padStart(2, '0'),
                  }))}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="월"
                />
              )}
            />
            <Controller
              name="birthDay"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <Dropdown
                  options={Array.from({ length: 31 }, (_, i) => ({
                    label: `${i + 1}일`,
                    value: `${(i + 1).toString().padStart(2, '0')}`,
                  }))}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="일"
                />
              )}
            />
          </div>
        </div>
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
