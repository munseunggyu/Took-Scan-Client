'use client'

// 제거 예정
import { applyCoupon } from '@/api'
import type { Coupon } from '@/types'
import { useMutation } from '@tanstack/react-query'

interface UseCouponParams {
  onSuccess?: (couponData: Coupon) => void
  setMsg?: (msg: string) => void
}

export function useCoupon({ onSuccess, setMsg }: UseCouponParams = {}) {
  const { mutate: applyCouponMutation, isPending: isApplyingCoupon } =
    useMutation({
      mutationFn: (couponCode: string) => applyCoupon(couponCode),
      onSuccess: (data) => {
        if (data.success) {
          // setMsg('쿠폰이 적용되었습니다.')
          onSuccess?.(data.data) // 상위 컴포넌트가 쿠폰데이터를 쓰고 싶으면
        } else {
          setMsg?.('쿠폰 적용에 실패했습니다.')
        }
      },
      onError: (error) => {
        console.log(error.message)
        setMsg?.(error.message)
      },
    })

  return {
    applyCouponMutation,
    isApplyingCoupon,
  }
}
