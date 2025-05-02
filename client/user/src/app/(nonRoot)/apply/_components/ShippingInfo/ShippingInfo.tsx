'use client'

import type { ShippingInfo as ShippingInfoType } from '@/app/(nonRoot)/apply/_types/apply'
import { BottomActionBar, Button } from '@tookscan/components'
import { debounce } from 'lodash'
import React, { useMemo, useState } from 'react'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'
import { useCoupon } from './hooks/useCoupon'
import { useUserInfoSync } from './hooks/useUserInfoSync'
import { AddressSection } from './sections/AddressSection'
import { CouponSection } from './sections/CouponSection'
import { EmailSection } from './sections/EmailSection'
import { PhoneSection } from './sections/PhoneSection'
import { RecipientSection } from './sections/RecipientSection'
import { INITIAL_SHIPPING_INFO } from './utils/constants'

interface ShippingInfoProps {
  goToNextStep: () => void
}

function ShippingInfo({ goToNextStep }: ShippingInfoProps) {
  // Zustand 스토어에서 shippingInfo와 업데이트 함수 가져오기
  const { context, setStep } = useApplyFunnelStore()
  // store에 shippingInfo가 없는 경우 INITIAL_SHIPPING_INFO로 local state 초기화
  const [shippingInfo, setShippingInfo] = useState<ShippingInfoType>(
    context.shippingInfo ?? INITIAL_SHIPPING_INFO
  )

  // “회원정보와 동일” 로직
  const { isSameAsDefault, handleSyncUserInfoToggle } = useUserInfoSync(
    shippingInfo,
    setShippingInfo
  )

  // 쿠폰 훅: 쿠폰 적용 성공 시 store의 couponInfo를 업데이트
  const { applyCouponMutation } = useCoupon({
    onSuccess: (couponData) => {
      goToNextStep()
      setStep({
        ...context,
        couponInfo: couponData,
      })
    },
  })

  // debounced 방식으로 shippingInfo 업데이트를 store에 반영
  const updateContext = useMemo(
    () =>
      debounce((newInfo: ShippingInfoType) => {
        goToNextStep()
        setStep({
          ...context,
          shippingInfo: newInfo,
        })
      }, 300),
    [context, setStep]
  )

  // 인풋 변경 핸들러: local state와 store 동기화
  const handleChange = (key: keyof ShippingInfoType, value: string) => {
    const updated = { ...shippingInfo, [key]: value }
    setShippingInfo(updated)
    updateContext(updated)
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
      <EmailSection shippingInfo={shippingInfo} handleChange={handleChange} />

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

      {/* 해당 영역에서 버튼 클릭 시 다음 단계로 이동 */}
      <BottomActionBar>
        <Button
          size="md"
          className="w-full font-semibold"
          onClick={goToNextStep}
        >
          주문하기
        </Button>
      </BottomActionBar>
    </div>
  )
}

export default React.memo(ShippingInfo)
