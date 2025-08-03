import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useToast } from '@tookscan/hooks'
import type { Common, ErrorRes } from '@tookscan/types'
import type { Coupon } from '.'
import { couponKeys, deleteCouponTemplate, postCoupon } from '.'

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

// 쿠폰 템플릿 삭제
export const useDeleteCouponTemplate = () => {
  const queryClient = useQueryClient()
  const { showToast } = useToast()
  return useMutation<Common<null>, ErrorRes, string>({
    mutationFn: deleteCouponTemplate,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: couponKeys.all })
    },
    onError: (error) => {
      showToast(
        error.error?.message || '쿠폰 템플릿 삭제에 실패했습니다.',
        'error'
      )
    },
  })
}
