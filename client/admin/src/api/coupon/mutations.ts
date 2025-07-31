import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { Common, ErrorRes } from '@tookscan/types'
import type { Coupon } from '.'
import { couponKeys, postCoupon } from '.'

// 관리자 쿠폰 등록
export const usePostCoupon = () => {
  const queryClient = useQueryClient()
  return useMutation<Common<Coupon>, ErrorRes, Coupon>({
    mutationFn: postCoupon,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: couponKeys.all })
    },
  })
}
