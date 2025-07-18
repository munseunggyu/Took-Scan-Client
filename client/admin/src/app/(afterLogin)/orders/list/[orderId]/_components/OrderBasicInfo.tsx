'use client'

import { usePatchTracking } from '@/api/orders'
import { InfoField } from '@/components/common/InfoField'
import { AdminButton, InputField } from '@tookscan/components'
import type { OrderStatus } from '@tookscan/types'
import { useState } from 'react'

interface Props {
  created_at: string
  arroved_at: string
  orderStatus: OrderStatus
  orderId: string
}

export const OrderBasicInfo = ({
  created_at,
  arroved_at,
  orderStatus,
  orderId,
}: Props) => {
  const isShowDeliveryInfo = orderStatus === 'POST_WAITING'
  const [trackingNumber, setTrackingNumber] = useState<string | null>(null)
  const { mutate: patchTracking } = usePatchTracking()
  const handlePatchTracking = () => {
    if (!trackingNumber) return
    patchTracking({ orderId, tracking_number: trackingNumber })
  }

  return (
    <InfoField
      title="1. 주문자 기본 정보"
      rows={[
        [
          { label: '주문 일시', content: created_at },
          { label: '결제 일시', content: arroved_at ?? '-' },
        ],
        [
          { label: '업체 도착 일시', content: '-' },
          { label: 'PDF 발송 일시', content: '-' },
        ],
        ...(isShowDeliveryInfo
          ? [
              [
                { label: '운송장 등록 일시', content: '-' },
                {
                  label: '운송장 번호',
                  content: (
                    <div className="flex w-full items-center justify-between">
                      <InputField
                        placeholder="운송장 번호 입력"
                        value={trackingNumber ?? ''}
                        className="w-[200px]"
                        onChange={(e) => setTrackingNumber(e.target.value)}
                      />
                      <AdminButton
                        size="sm"
                        className="btn1 h-[36px]"
                        onClick={handlePatchTracking}
                      >
                        등록
                      </AdminButton>
                    </div>
                  ),
                },
              ],
            ]
          : []),
      ]}
    />
  )
}
