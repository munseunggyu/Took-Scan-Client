'use client'

import React, { useState } from 'react'
import { debounce } from 'lodash'
import { useApplyFunnel } from '@/app/(nonRoot)/apply/_contexts/ApplyFunnelProvider'

import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import { INITIAL_SHIPPING_INFO } from './utils/constants'
import { useUserInfoSync } from './hooks/useUserInfoSync'
import { useCoupon } from './hooks/useCoupon'

import { RecipientSection } from './sections/RecipientSection'
import { PhoneSection } from './sections/PhoneSection'
import { EmailSection } from './sections/EmailSection'
import { AddressSection } from './sections/AddressSection'
import { CouponSection } from './sections/CouponSection'

function ShippingInfo() {
  const { context, setStep } = useApplyFunnel()

  const [shippingInfo, setShippingInfo] = useState<ShippingInfoType>(
    'shippingInfo' in context ? context.shippingInfo : INITIAL_SHIPPING_INFO
  )

  // “회원정보와 동일” 로직
  const { isSameAsDefault, handleSyncUserInfoToggle } = useUserInfoSync(
    shippingInfo,
    setShippingInfo
  )

  // 쿠폰 훅
  const { applyCouponMutation } = useCoupon({
    onSuccess: (couponData) => {
      setStep('Step2', {
        ...context,
        couponInfo: couponData,
      })
    },
  })

  // debounced context 업데이트
  const updateContext = React.useMemo(
    () =>
      debounce((newInfo: ShippingInfoType) => {
        setStep('Step2', {
          ...context,
          shippingInfo: newInfo,
        })
      }, 300),
    [context, setStep]
  )

  // 인풋 변경 핸들러
  const handleChange = (key: keyof ShippingInfoType, value: string) => {
    const updated = { ...shippingInfo, [key]: value }
    setShippingInfo(updated)
    updateContext(updated)
  }

  // shippingInfo가 없으면 null
  if (!('shippingInfo' in context)) {
    return null
  }

  return (
    <div className="flex w-full flex-col gap-4">
      {/* (1) 수령인 & 회원정보 동기화 */}
      <RecipientSection
        shippingInfo={shippingInfo}
        handleChange={handleChange}
        isSameAsDefault={isSameAsDefault}
        onToggleSameAsDefault={handleSyncUserInfoToggle}
      />

      {/* (2) 전화번호 */}
      <PhoneSection
        shippingInfo={shippingInfo}
        handleChange={handleChange}
        isSameAsDefault={isSameAsDefault}
        onToggleSameAsDefault={handleSyncUserInfoToggle}
      />

      {/* (3) 이메일 */}
      <EmailSection
        shippingInfo={shippingInfo}
        handleChange={handleChange}
      />

      {/* (4) 주소 입력 */}
      <AddressSection
        shippingInfo={shippingInfo}
        handleChange={handleChange}
        context={context}
      />

      {/* (5) 쿠폰 */}
      <CouponSection
        shippingInfo={shippingInfo}
        handleChange={handleChange}
        applyCouponMutation={(code) => applyCouponMutation(code)}
      />
    </div>
  )
}

export default React.memo(ShippingInfo)
