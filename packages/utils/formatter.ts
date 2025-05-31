export const formatWon = (
  amount: number | null = 0,
  withWon = true
): string => {
  const validAmount = amount ?? 0 // amount가 null이면 0을 사용
  const formattedAmount = validAmount.toLocaleString('ko-KR')
  return withWon ? formattedAmount + '원' : formattedAmount
}

export function formatPhone(value: string): string {
  const numbers = value.replace(/\D/g, '')
  const limited = numbers.slice(0, 11)

  if (limited.length <= 3) {
    return limited
  } else if (limited.length <= 7) {
    return `${limited.slice(0, 3)}-${limited.slice(3)}`
  } else {
    return `${limited.slice(0, 3)}-${limited.slice(3, 7)}-${limited.slice(7)}`
  }
}
