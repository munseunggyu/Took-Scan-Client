// 한글, 영어, 숫자, 띄어쓰기 입력 가능
export const validateKR_EN_NUM_SPACE = (value: string) => {
  return /^[가-힣ㄱ-ㅎㅏ-ㅣa-zA-Z0-9\s]*$/.test(value)
}

export const validateNumber = (value: string) => {
  return /^[0-9]*$/.test(value)
}

export function validateEmail(email: string): boolean {
  return /\S+@\S+\.\S+/.test(email)
}
