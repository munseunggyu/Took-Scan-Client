'use client'

import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import { InputField, TitleLabel } from '@tookscan/components'

interface RecipientSectionProps {
  shippingInfo: ShippingInfoType
  handleChange: (key: keyof ShippingInfoType, value: string) => void
  onEditClick: () => void
}

export function RecipientSection({
  shippingInfo,
  handleChange,
  onEditClick,
}: RecipientSectionProps) {
  return (
    <>
      {/* 받는 이 */}
      <TitleLabel size="lg" title="받는 이" />
      <InputField
        type="simple"
        value={shippingInfo.recipient}
        onChange={(e) => handleChange('recipient', e.target.value)}
        placeholder="수령인"
        readOnly
        className="max-w-full"
      />

      <button onClick={onEditClick}>...</button>
    </>
  )
}
