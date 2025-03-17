export type OrderStatus =
  | 'APPLY_COMPLETED'
  | 'PAYMENT_WAITING'
  | 'PAYMENT_COMPLETED'
  | 'SCAN_IN_PROGRESS'
  | 'ALL_COMPLETED'
  | 'CANCEL'
  | 'AS'

export type PaymentMethod =
  | 'CARD'
  | 'VERTUAL_ACCOUNT'
  | 'EASY_PAY'
  | 'PHONE'
  | 'ACCOUNT_TRANSFER'
  | 'GIFT_VOUCHER'

export type EasyPaymentProvider =
  | 'TOSS_PAY'
  | 'NAVER_PAY'
  | 'SAMSUNGP_AY'
  | 'APPLE_PAY'
  | 'L_PAY'
  | 'KAKAO_PAY'
  | 'PIN_PAY'
  | 'PAYCO'
  | 'SSG_PAY'

export interface Document {
  name: string
  page: number
  price: number
  recovery_option: 'DISCARD' | 'RAW' | 'SPRING'
}

export interface CustomerInfo {
  name: string
  email: string
  phone_number: number
}
export interface Order {
  id: string
  order_number: string
  order_status: OrderStatus
  order_date: string
  receiver_name: string
  tracking_number: string
  delivery_price: number
  address: string
  documents: Document[]
  document_description: string
  payment_method?: PaymentMethod
  easy_payment_provider?: EasyPaymentProvider
  payment_total?: number
  user_info: CustomerInfo
  coupon_name?: string
  discount_price?: number
}

export interface Coupon {
  id: number
  name: string
  description: string
  type: 'PERCENTAGE' | 'AMOUNT' | 'DELIVERY_PRICE_FREE'
  discount_price: number
  discount_percent: number
  expiration_date: string // ISO 8601 format (yyyy-MM-dd HH:mm)
}
