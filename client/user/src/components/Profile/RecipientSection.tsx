'use client'

import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import { InputField, TitleLabel } from '@tookscan/components'

interface RecipientSectionProps {
  shippingInfo: ShippingInfoType
  handleChange: (key: keyof ShippingInfoType, value: string) => void
}

export function RecipientSection({
  shippingInfo,
  handleChange,
}: RecipientSectionProps) {
  return (
    <div className="flex flex-col gap-2">
      {/* 받는 이 */}
      <TitleLabel size="lg" title="받는 이" />
      <InputField
        type="simple"
        value={shippingInfo?.recipient ?? ''}
        onChange={(e) => handleChange('recipient', e.target.value)}
        placeholder="수령인"
        readOnly
        className="max-w-full"
      />
    </div>
  )
}
