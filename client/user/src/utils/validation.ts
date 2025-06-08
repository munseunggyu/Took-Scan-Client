// 연속된 문자 체크
const hasConsecutiveChars = (str: string): boolean => {
  if (str.length < 3) return false

  const lowerStr = str.toLowerCase()

  for (let i = 0; i < lowerStr.length - 2; i++) {
    const char1 = lowerStr.charCodeAt(i)
    const char2 = lowerStr.charCodeAt(i + 1)
    const char3 = lowerStr.charCodeAt(i + 2)

    // 연속된 숫자나 알파벳 체크
    if (
      (char2 === char1 + 1 && char3 === char2 + 1) ||
      (char2 === char1 - 1 && char3 === char2 - 1)
    ) {
      return true
    }
  }
  return false
}

// 동일한 문자 반복 체크
const hasRepeatedChars = (str: string): boolean => {
  if (str.length < 3) return false

  for (let i = 0; i < str.length - 2; i++) {
    if (str[i] === str[i + 1] && str[i + 1] === str[i + 2]) {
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
    alphanumeric: alphanumericValid,
    isValid: lengthValid && alphanumericValid,
  }
}

// 비밀번호 유효성 검사
export const validatePassword = (password: string, username: string) => {
  const trimmedPassword = password.trim()
  const lengthValid =
    trimmedPassword.length >= 8 && trimmedPassword.length <= 20
  const alphanumericValid =
    /[a-zA-Z]/.test(trimmedPassword) && /[0-9]/.test(trimmedPassword)
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(trimmedPassword)
  const notSameAsUsername = trimmedPassword !== username.trim()
  const noConsecutive = !hasConsecutiveChars(trimmedPassword)
  const noRepeated = !hasRepeatedChars(trimmedPassword)

  const validation = {
    length: lengthValid,
    alphanumeric: alphanumericValid,
    hasSpecialChar,
    notSameAsUsername,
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
