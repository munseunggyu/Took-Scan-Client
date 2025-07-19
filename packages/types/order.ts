export type OrderStatus =
  | 'APPLY_COMPLETED'
  | 'COMPANY_ARRIVED'
  | 'PAYMENT_WAITING'
  | 'PAYMENT_COMPLETED'
  | 'SCAN_WAITING'
  | 'SCAN_IN_PROGRESS'
  | 'SCAN_COMPLETED'
  | 'RECOVERY_IN_PROGRESS'
  | 'POST_WAITING'
  | 'ALL_COMPLETED'
  | 'CANCEL'
  | 'AS'

export type ScanStatus =
  | 'UNABLE'
  | 'ENABLE'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'FAILED'

export type PaymentMethod =
  | 'CARD'
  | 'VERTUAL_ACCOUNT'
  | 'EASY_PAY' // 백엔드 확인 후 삭제 예정
  | 'PHONE'
  | 'ACCOUNT_TRANSFER'
  | 'GIFT_VOUCHER'
  | 'EASY_PAYMENT'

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

export interface Coupon {
  id: number
  name: string
  description: string
  type: 'PERCENTAGE' | 'AMOUNT' | 'DELIVERY_PRICE_FREE'
  discount_price: number
  discount_percent: number
  expiration_date: string // ISO 8601 format (yyyy-MM-dd HH:mm)
}
