import type { PageInfo } from '@tookscan/types'

export type CouponType =
  | 'DELIVERY_PRICE_FREE'
  | 'PERCENTAGE'
  | 'AMOUNT'
  | 'OCR_FREE'
export type CouponStatus = 'WAITING' | 'ACTIVE' | 'INACTIVE' | 'ALL'
export type CouponFormat = 'DEFINED' | 'AUTO_GENERATED'
export interface Coupon {
  name: string
  format: CouponFormat
  auto_generated_count: number
  auto_generated_tag: string
  defined_code: string
  defined_max_used_count: number | null
  type: CouponType
  discount_price: number
  discount_percent: number
  max_discount_price: number | null
  min_order_price: number | null
  start_date_time: string
  end_date_time: string
  max_used_per_user_count: number | null
}

export interface UsedCouponOverviewsParams {
  id: string
  search?: string
  searchType?: string
  page: number
  size: number
}

export interface UsedCoupon {
  id: string
  issued_at: string
  used_at: string
  order: {
    id: string
    order_number: string
  }
  discount_amount: number
  code: string
}
export interface UsedCouponOverviewsRes {
  page_info: PageInfo
  used_coupons: UsedCoupon[]
  name: string
}

export interface IssuedCouponOverviewsParams {
  id: string
  page: number
  size: number
}
export interface IssuedCoupon {
  id: string
  code: string
  created_at: string
  is_used: boolean
  order: {
    id: string
    order_number: string
  }
  tag: string
  name: string
}
export interface IssuedCouponOverviewsRes {
  page_info: PageInfo
  issued_coupons: IssuedCoupon[]
  name: string
  tag: string
}

export interface CouponOverviewsParams {
  page: number
  size: number
  status?: CouponStatus
  format?: CouponFormat
  type?: CouponType
}

export interface CouponOverview {
  id: string
  name: string
  description: string
  status: CouponStatus
  format: CouponFormat
  type: CouponType
  used_count: number
  max_used_count: number
  start_at: string
  end_at: string
  created_at: string
  updated_at: string
}

export interface CouponOverviewsRes {
  page_info: PageInfo
  coupons: CouponOverview[]
  name: string
  total_count: number
  waiting_count: number
  active_count: number
  inactive_count: number
}

export interface CouponTemplateDetail {
  id: string
  name: string
  format: CouponFormat
  auto_generated_count: number
  auto_generated_tag: string
  defined_code: string
  defined_max_used_count: number | null
  type: CouponType
  discount_price: number
  discount_percent: number
  max_discount_price: number | null
  min_order_price: number | null
  start_date_time: string
  end_date_time: string
  max_used_per_user_count: number | null
}
