import { useMutation } from '@tanstack/react-query'
import type { Common, ErrorRes } from '@tookscan/types'
import type { Coupon } from '.'
import { postCoupon } from '.'

// 관리자 쿠폰 등록
export const usePostCoupon = () => {
  return useMutation<Common<Coupon>, ErrorRes, Coupon>({
    mutationFn: postCoupon,
  })
}
