export const verifyUsername = (username: string) => {
  // 1. 한글과 영어 혼합 여부 체크
  const isMixed = /[a-zA-Z]/.test(username) && /[가-힣]/.test(username)
  if (isMixed) return false // 한글과 영어 혼합 불가

  // 2. 한글, 영문만 허용 (특수문자와 띄어쓰기 불가)
  const isValid = /^[a-zA-Z가-힣]+$/.test(username)
  if (!isValid) return false // 특수문자, 띄어쓰기 포함 시 false

  // 3. 한글의 경우 6~30바이트 체크
  if (/^[가-힣]+$/.test(username)) {
    const byteLength = new TextEncoder().encode(username).length
    if (byteLength < 6 || byteLength > 30) return false // 한글 바이트 수 범위 초과
  }

  // 4. 영문 이름의 경우 2~30바이트 체크
  if (/^[a-zA-Z]+$/.test(username)) {
    const byteLength = new TextEncoder().encode(username).length
    if (byteLength < 2 || byteLength > 30) return false // 영문 바이트 수 범위 초과
  }

  return true // 모든 조건을 통과하면 true
}

export const verifyPhone = (formattedPhone: string): boolean => {
  // 1. 숫자만 허용
  const phone = formattedPhone.replace(/-/g, '')
  if (!/^\d+$/.test(phone)) return false

  // 2. 길이 제한
  if (phone.length > 11) return false

  // 3. 앞자리 유효성 검사
  const validPrefixes = ['010', '011', '016', '017', '018', '019']
  const prefix = phone.slice(0, 3)
  if (!validPrefixes.includes(prefix)) return false

  // 4. 전체 자리 수 확인 (앞자리 3자리 + 7~8자리)
  const bodyLength = phone.length - 3
  if (bodyLength < 7 || bodyLength > 8) return false

  return true
}

export const verifyAuthcode = (code: string | number): boolean => {
  const str = String(code).trim()
  return /^\d{6}$/.test(str)
}
