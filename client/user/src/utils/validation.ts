// 연속된 문자 체크 (5음절 이상)
const hasConsecutiveChars = (str: string): boolean => {
  if (str.length < 5) return false

  const lowerStr = str.toLowerCase()

  for (let i = 0; i < lowerStr.length - 4; i++) {
    const char1 = lowerStr.charCodeAt(i)
    const char2 = lowerStr.charCodeAt(i + 1)
    const char3 = lowerStr.charCodeAt(i + 2)
    const char4 = lowerStr.charCodeAt(i + 3)
    const char5 = lowerStr.charCodeAt(i + 4)

    // 연속된 5개 문자 체크 (증가 또는 감소)
    if (
      (char2 === char1 + 1 &&
        char3 === char2 + 1 &&
        char4 === char3 + 1 &&
        char5 === char4 + 1) ||
      (char2 === char1 - 1 &&
        char3 === char2 - 1 &&
        char4 === char3 - 1 &&
        char5 === char4 - 1)
    ) {
      return true
    }
  }
  return false
}

// 동일한 문자 반복 체크 (5음절 이상)
const hasRepeatedChars = (str: string): boolean => {
  if (str.length < 5) return false

  for (let i = 0; i < str.length - 4; i++) {
    if (
      str[i] === str[i + 1] &&
      str[i + 1] === str[i + 2] &&
      str[i + 2] === str[i + 3] &&
      str[i + 3] === str[i + 4]
    ) {
      return true
    }
  }
  return false
}

// 아이디 유효성 검사
export const validateUsername = (username: string) => {
  const trimmedUsername = username.trim()
  const lengthValid =
    trimmedUsername.length >= 6 && trimmedUsername.length <= 20
  const hasAlpha = /[a-zA-Z]/.test(trimmedUsername)
  const hasNumber = /[0-9]/.test(trimmedUsername)
  const noSpecialChar = /^[a-zA-Z0-9]*$/.test(trimmedUsername)
  const alphanumericValid =
    hasAlpha && hasNumber && noSpecialChar && trimmedUsername.length > 0

  return {
    length: lengthValid,
    hasAlpha: hasAlpha && noSpecialChar && trimmedUsername.length > 0,
    hasNumber: hasNumber && noSpecialChar && trimmedUsername.length > 0,
    alphanumeric: alphanumericValid,
    isValid: lengthValid && alphanumericValid,
  }
}

// 비밀번호 유효성 검사
export const validatePassword = (
  password: string,
  username?: string,
  currentPassword?: string
) => {
  const trimmedPassword = password.trim()
  const lengthValid =
    trimmedPassword.length >= 8 && trimmedPassword.length <= 20
  const hasAlpha = /[a-zA-Z]/.test(trimmedPassword)
  const hasNumber = /[0-9]/.test(trimmedPassword)
  const alphanumericValid = hasAlpha && hasNumber
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(trimmedPassword)

  // 아이디와 비교 (회원가입시)
  const notSameAsUsername = username
    ? trimmedPassword !== username.trim()
    : true

  // 기존 비밀번호와 비교 (비밀번호 변경시)
  const notSameAsCurrentPassword = currentPassword
    ? trimmedPassword !== currentPassword.trim()
    : true

  const noConsecutive = !hasConsecutiveChars(trimmedPassword)
  const noRepeated = !hasRepeatedChars(trimmedPassword)

  const validation = {
    length: lengthValid,
    hasAlpha,
    hasNumber,
    alphanumeric: alphanumericValid,
    hasSpecialChar,
    notSameAsUsername,
    notSameAsCurrentPassword,
    noConsecutive,
    noRepeated,
  }

  return {
    ...validation,
    isValid: Object.values(validation).every(Boolean),
  }
}

// 입력값 정제 함수
export const sanitizeInput = (
  value: string,
  type: 'serialId' | 'password'
): string => {
  if (type === 'serialId') {
    return value.replace(/[^a-zA-Z0-9]/g, '').slice(0, 20)
  }
  return value.slice(0, 20)
}
