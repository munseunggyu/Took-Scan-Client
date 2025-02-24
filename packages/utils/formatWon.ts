export const formatWon = (amount: number): string => {
  return amount.toLocaleString('ko-KR') + '원'
}
