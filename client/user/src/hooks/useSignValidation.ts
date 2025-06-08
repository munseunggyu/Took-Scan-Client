'use client'

import { useEffect, useMemo, useState } from 'react'
import { validatePassword, validateUsername } from '../utils/validation'

interface ValidationStatus {
  length: boolean
  hasAlpha: boolean
  hasNumber: boolean
  alphanumeric: boolean
  isValid: boolean
}

interface PasswordValidationStatus extends ValidationStatus {
  hasSpecialChar: boolean
  notSameAsUsername: boolean
  notSameAsCurrentPassword: boolean
  noConsecutive: boolean
  noRepeated: boolean
}

export const useSignValidation = (
  username: string,
  password: string,
  confirmPassword: string
) => {
  const [usernameValidation, setUsernameValidation] =
    useState<ValidationStatus>({
      length: false,
      hasAlpha: false,
      hasNumber: false,
      alphanumeric: false,
      isValid: false,
    })

  const [passwordValidation, setPasswordValidation] =
    useState<PasswordValidationStatus>({
      length: false,
      hasAlpha: false,
      hasNumber: false,
      alphanumeric: false,
      hasSpecialChar: false,
      notSameAsUsername: true,
      notSameAsCurrentPassword: true,
      noConsecutive: true,
      noRepeated: true,
      isValid: false,
    })

  // 아이디 유효성 검사
  const usernameValidationResult = useMemo(() => {
    return validateUsername(username)
  }, [username])

  // 비밀번호 유효성 검사 (아이디와 비교)
  const passwordValidationResult = useMemo(() => {
    return validatePassword(password, username, undefined)
  }, [password, username])

  // 상태 업데이트
  useEffect(() => {
    setUsernameValidation(usernameValidationResult)
  }, [usernameValidationResult])

  useEffect(() => {
    setPasswordValidation(passwordValidationResult)
  }, [passwordValidationResult])

  // 비밀번호 확인 필드 활성화 여부
  const passwordConfirmEnabled = useMemo(() => {
    return passwordValidation.isValid
  }, [passwordValidation.isValid])

  // 비밀번호 확인 유효성
  const isConfirmPasswordValid = useMemo(() => {
    return (
      passwordConfirmEnabled &&
      password === confirmPassword &&
      confirmPassword.length > 0
    )
  }, [passwordConfirmEnabled, password, confirmPassword])

  // 전체 폼 유효성
  const isFormValid = useMemo(() => {
    return (
      usernameValidation.isValid &&
      passwordValidation.isValid &&
      isConfirmPasswordValid
    )
  }, [
    usernameValidation.isValid,
    passwordValidation.isValid,
    isConfirmPasswordValid,
  ])

  return {
    usernameValidation,
    passwordValidation,
    passwordConfirmEnabled,
    isFormValid,
    isConfirmPasswordValid,
    isUsernameValid: usernameValidation.isValid,
    isPasswordValid: passwordValidation.isValid,
  }
}
