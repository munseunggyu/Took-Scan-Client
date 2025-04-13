'use client'

import { applyCoupon } from '@/api'
import type { Coupon } from '@/types'
import { useMutation } from '@tanstack/react-query'
import { useToast } from '@tookscan/hooks'

interface UseCouponParams {
  onSuccess?: (couponData: Coupon) => void
}

export function useCoupon({ onSuccess }: UseCouponParams = {}) {
  const { showToast } = useToast()

  const { mutate: applyCouponMutation, isPending: isApplyingCoupon } =
    useMutation({
      mutationFn: (couponCode: string) => applyCoupon(couponCode),
      onSuccess: (data) => {
        if (data.success) {
          showToast('쿠폰이 적용되었습니다.', 'success', 'check')
          onSuccess?.(data.data) // 상위 컴포넌트가 쿠폰데이터를 쓰고 싶으면
        } else {
          showToast(
            data.error?.message || '쿠폰 적용에 실패했습니다.',
            'error',
            'warning-2',
          )
        }
      },
      onError: () => {
        showToast('쿠폰 적용에 실패했습니다.', 'error', 'warning-2')
      },
    })

  return {
    applyCouponMutation,
    isApplyingCoupon,
  }
}
