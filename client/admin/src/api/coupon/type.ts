export type CouponType = 'DELIVERY_PRICE_FREE' | 'PERCENTAGE' | 'AMOUNT'
export interface Coupon {
  name: string
  description: string
  type: 'DELIVERY_PRICE_FREE'
  is_possible_duplicated_apply: boolean
  is_user_only: boolean
  count: number
  tag: string
  discount_price: number
  discount_percent: number
  start_date_time: string
  end_date_time: string
}
