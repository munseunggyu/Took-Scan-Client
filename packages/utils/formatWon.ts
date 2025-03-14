export const formatWon = (amount: number | null = 0): string => {
  const validAmount = amount ?? 0 // amount가 null이면 0을 사용
  return validAmount.toLocaleString('ko-KR') + '원'
}
