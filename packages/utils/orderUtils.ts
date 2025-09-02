// 기본 400 페이지까지 3000원 이후 300페이지 단위마다 + 3000원 즉, 401은 6000원
const springPrice = (pages?: number) => {
  if (!pages || pages <= 400) return 3000
  return 3000 + Math.ceil((pages - 400) / 300) * 3000
}

export const restoreOptions = (pages?: number) => [
  { type: 'DISCARD', label: 'PDF만 받기', price: 0 },
  { type: 'RAW', label: '낱장으로 받기', price: 0 },
  {
    type: 'SPRING',
    label: '스프링 제본 받기',
    price: springPrice(pages ?? 0),
  },
]

export const RESTORE_OPTIONS: {
  type: 'DISCARD' | 'RAW' | 'SPRING'
  label: string
  price: number
}[] = [
  { type: 'DISCARD', label: 'PDF만 받기', price: 0 },
  { type: 'RAW', label: '낱장으로 받기', price: 0 },
  { type: 'SPRING', label: '스프링 제본 받기', price: 3000 },
]

export const DELIVERY_OPTIONS = [
  '선택안함',
  '문 앞에 놓아주세요',
  '배송 전 연락주세요',
  '경비실에 맡겨주세요',
  '직접 입력',
]
