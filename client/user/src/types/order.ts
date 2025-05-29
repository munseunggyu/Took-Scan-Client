import type { EasyPaymentProvider, PaymentMethod } from '@tookscan/types'
import type { Address } from './api'

export type OrderStatus =
  | 'APPLY_COMPLETED'
  | 'COMPANY_ARRIVED'
  | 'PAYMENT_WAITING'
  | 'PAYMENT_COMPLETED'
  | 'SCAN_IN_PROGRESS'
  | 'ALL_COMPLETED'
  | 'CANCEL'
  | 'AS'

export type RecoveryOption = 'DISCARD' | 'RAW' | 'SPRING'

export interface Document {
  name: string
  page: number
  price: number
  recovery_option: RecoveryOption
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

export interface OrderDocuments {
  cutting_price: number
  document_price: number
  name: string
  one_day_scan_price: number
  page_count: number
  recovery_option: RecoveryOption
  recovery_price: number
}

export interface OrderDetail {
  address: Address
  address_detail: string
  coupon_id: null | number
  coupon_name: null | string
  coupon_percentage: null | number
  coupon_price: null | number
  coupon_type: null | CouponType
  cutting_price: number
  delivery_expiration_date: string
  delivery_price: number
  delivery_request: string
  documents: OrderDocuments[]
  documents_price: number
  email: string
  id: number
  is_one_day_scan: boolean
  one_day_scan_price: number
  order_date: string
  order_number: string
  order_status: OrderStatus
  payment_date: null | string
  payment_expiration_date: null | string
  payment_total: number
  phone_number: string
  receipt_url: null | string
  receiver_name: string
  zone_code: string
}

export type CouponType = 'PERCENTAGE' | 'AMOUNT' | 'DELIVERY_PRICE_FREE'

export interface Coupon {
  id: number
  name: string
  description: string
  type: CouponType
  discount_price: number
  discount_percent: number
  expiration_date: string // ISO 8601 format (yyyy-MM-dd HH:mm)
}

export interface UpdateOrderInfoRequest {
  email: string
  address: Address
  delivery_request?: string
}

export interface UpdateOrderHistoryRequest {
  documents: {
    name: string
    page_count: number
    recovery_option: RecoveryOption
  }[]

  is_one_day_scan: boolean
  address?: Address
  delivery_request?: string
}
