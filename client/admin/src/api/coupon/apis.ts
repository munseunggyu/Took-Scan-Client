import { httpInstance } from '@tookscan/config'
import type { Coupon } from '.'

// 쿠폰 등록
export const postCoupon = async (coupon: Coupon) => {
  const response = await httpInstance.post('/coupons', {
    json: coupon,
  })
  if (!response.ok) {
    const error = await response.json()
    throw error
  }
  return response.json()
}
