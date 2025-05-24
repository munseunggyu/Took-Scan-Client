import type { EasyPaymentProvider, PaymentMethod } from '@tookscan/types'

export type OrderStatus =
  | 'APPLY_COMPLETED'
  | 'COMPANY_ARRIVED'
  | 'PAYMENT_WAITING'
  | 'PAYMENT_COMPLETED'
  | 'SCAN_IN_PROGRESS'
  | 'ALL_COMPLETED'
  | 'CANCEL'
  | 'AS'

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
  documents: (Document & {
    page_count: number
  })[]
  document_description: string
  payment_method?: PaymentMethod
  easy_payment_provider?: EasyPaymentProvider
  payment_total?: number
  user_info: CustomerInfo // 추후 삭제 예정
  delivery_info: {
    email: string
    phone_number: string
    receiver_name: string
  }
  coupon_name?: string
  discount_price?: number
  delivery_expiration_date?: string
  payment_expiration_date?: string
  is_delivery?: boolean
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
