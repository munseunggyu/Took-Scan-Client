'use client'

import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import { ConsentLabel, InputField, TitleLabel } from '@tookscan/components'

interface RecipientSectionProps {
  shippingInfo: ShippingInfoType
  handleChange: (key: keyof ShippingInfoType, value: string) => void
  isSameAsDefault: boolean
  onToggleSameAsDefault: () => void
}

export function RecipientSection({
  shippingInfo,
  handleChange,
  isSameAsDefault,
  onToggleSameAsDefault,
}: RecipientSectionProps) {
  return (
    <>
      {/* 회원정보와 동일 */}
      <ConsentLabel
        content="회원정보와 동일"
        consentStatus={isSameAsDefault}
        size="lg"
        onClick={onToggleSameAsDefault}
      />

      {/* 받는 이 */}
      <TitleLabel size="lg" type="required" title="받는 이" />
      <InputField
        type="simple"
        value={shippingInfo.recipient}
        onChange={(e) => handleChange('recipient', e.target.value)}
        placeholder="홍길동"
      />
    </>
  )
}
