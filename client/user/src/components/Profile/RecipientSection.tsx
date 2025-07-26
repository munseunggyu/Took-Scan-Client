'use client'

import { InputField, TitleLabel } from '@tookscan/components'

interface RecipientSectionProps {
  userName: string
}

export function RecipientSection({ userName }: RecipientSectionProps) {
  return (
    <div className="flex flex-col gap-2">
      {/* 받는 이 */}
      <TitleLabel size="lg" title="받는 이" />
      <InputField
        type="text"
        defaultValue={userName}
        placeholder="수령인"
        readOnly
        className="max-w-full"
      />
    </div>
  )
}
