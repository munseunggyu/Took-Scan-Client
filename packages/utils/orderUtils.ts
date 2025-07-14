export const restoreOptions = new Map([
  [
    'DISCARD',
    {
      label: 'PDF만 받기',
      type: 'DISCARD',
      price: 0,
    },
  ],
  [
    'RAW',
    {
      label: '낱장으로 받기',
      type: 'RAW',
      price: 0,
    },
  ],
  [
    'SPRING',
    {
      label: '스프링 제본 받기',
      type: 'SPRING',
      price: 3000,
    },
  ],
])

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
