'use client'

import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import { Button, InputField, TitleLabel } from '@tookscan/components'

interface CouponSectionProps {
  shippingInfo: ShippingInfoType
  handleChange: (key: keyof ShippingInfoType, value: string) => void
  // 쿠폰 훅에서 가져온 메서드
  applyCouponMutation: (couponCode: string) => void
}

export function CouponSection({
  shippingInfo,
  handleChange,
  applyCouponMutation,
}: CouponSectionProps) {
  return (
    <>
      <TitleLabel
        size="lg"
        type="default"
        title="할인 쿠폰"
        description="쿠폰코드를 입력하면 즉시 할인혜택이 적용됩니다."
      />
      <div className="flex flex-row gap-2">
        <InputField
          type="simple"
          value={shippingInfo.coupon}
          onChange={(e) => handleChange('coupon', e.target.value)}
          placeholder="쿠폰 코드"
        />
        <Button
          size="md"
          className="whitespace-nowrap px-6 py-3"
          onClick={() => applyCouponMutation(shippingInfo.coupon || '')}
        >
          쿠폰 적용
        </Button>
      </div>
    </>
  )
}
