'use client'

import { testEmail } from '@/api'
import type { ShippingInfo as ShippingInfoType } from '@/types/book'
import { Button, InputField, TitleLabel } from '@tookscan/components'
import { useCallback, useState } from 'react'

interface EmailSectionProps {
  shippingInfo: ShippingInfoType
  handleChange: (key: keyof ShippingInfoType, value: string) => void
}

export function EmailSection({
  shippingInfo,
  handleChange,
}: EmailSectionProps) {
  const [isTestEmailSent, setIsTestEmailSent] = useState(false)

  const handleTestEmail = useCallback(async () => {
    setIsTestEmailSent(true)
    try {
      await testEmail(shippingInfo.email)
      console.log('테스트 메일 전송 성공')
    } catch {
      console.log('테스트 메일 전송 실패')
    } finally {
      setTimeout(() => setIsTestEmailSent(false), 3000)
    }
  }, [shippingInfo.email])

  return (
    <>
      <TitleLabel size="lg" type="required" title="이메일" />
      <div className="flex flex-row gap-2">
        <InputField
          type="simple"
          value={shippingInfo.email}
          onChange={(e) => handleChange('email', e.target.value)}
          placeholder="email@example.com"
        />
        <Button
          size="md"
          className="whitespace-nowrap px-6 py-3"
          onClick={handleTestEmail}
          disabled={!shippingInfo.email || isTestEmailSent}
        >
          테스트 메일 발송
        </Button>
      </div>
    </>
  )
}
