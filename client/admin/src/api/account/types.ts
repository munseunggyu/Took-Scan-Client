// types
export interface Customer {
  id: string
  serial_id: string
  name: string
  phone_number: string
  email: string
  total_order_count: number
  total_payment_amount: number
  total_order_document_count: number
  sign_up_date: string
  memo: string
  provider: string
}

export interface CustomerParams {
  searchType: string
  searchQuery: string
  startDate: string | null
  endDate: string | null
  page: number
  size: number
  provider?: string // DEFAULT, KAKAO, GOOGLE, NAVER
  sort?: string // order-count, total-pages, total-amount
}
