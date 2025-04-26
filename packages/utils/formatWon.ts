export const formatWon = (
  amount: number | null = 0,
  withWon = true,
): string => {
  const validAmount = amount ?? 0 // amount가 null이면 0을 사용
  const formattedAmount = validAmount.toLocaleString('ko-KR')
  return withWon ? formattedAmount + '원' : formattedAmount
}
