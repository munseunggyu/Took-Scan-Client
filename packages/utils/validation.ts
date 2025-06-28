// 한글, 영어, 숫자, 띄어쓰기 입력 가능
export const validateKR_EN_NUM_SPACE = (value: string) => {
  return /^[가-힣ㄱ-ㅎㅏ-ㅣᆞa-zA-Z0-9\s]*$/.test(value)
}

export const validateNumber = (value: string) => {
  return /^[0-9]*$/.test(value)
}

export function validateEmail(email: string): boolean {
  return /\S+@\S+\.\S+/.test(email)
}

// 특수문자, 한글 입력 불가
export const validateSpecialChar = (value: string) => {
  return /^[a-zA-Z0-9\s]*$/.test(value)
}

export const validateId = (value: string) => {
  const filtered = value.replace(/[^a-z0-9]/g, '')
  return filtered
}

export const validatePassword = (value: string) => {
  const filtered = value.replace(/\s+/g, '')
  return filtered
}
