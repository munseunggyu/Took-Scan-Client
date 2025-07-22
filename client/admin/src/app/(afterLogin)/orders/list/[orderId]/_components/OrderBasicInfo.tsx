'use client'

import type { OrderDetail } from '@/api/orders'
import { usePatchTracking } from '@/api/orders'
import { InfoField } from '@/components/common/InfoField'
import { AdminButton } from '@tookscan/components'
import { useState } from 'react'

interface Props {
  orderDetailData: OrderDetail
}

export const OrderBasicInfo = ({ orderDetailData }: Props) => {
  const isShowDeliveryInfo =
    orderDetailData.order_status === 'RECOVERY_IN_PROGRESS' ||
    !!orderDetailData.tracking_number
  const [trackingNumber, setTrackingNumber] = useState<string | null>(null)
  const { mutate: patchTracking } = usePatchTracking()
  const handlePatchTracking = () => {
    if (!trackingNumber) return
    patchTracking({
      delivery_id: orderDetailData.user.delivery_id,
      tracking_number: trackingNumber,
    })
  }

  return (
    <InfoField
      title="1. 주문자 기본 정보"
      rows={[
        [
          { label: '주문 일시', content: orderDetailData.created_at },
          { label: '결제 일시', content: '-' },
        ],
        [
          {
            label: '업체 도착 일시',
            content: orderDetailData.arrived_at ?? '-',
          },
          { label: 'PDF 발송 일시', content: '-' },
        ],
        ...(isShowDeliveryInfo
          ? [
              [
                {
                  label: '운송장 등록 일시',
                  content: orderDetailData.tracking_number
                    ? orderDetailData.tracking_number_registered_at
                    : '-',
                },
                {
                  label: '운송장 번호',
                  content: (
                    <div className="flex w-full items-center justify-between">
                      {orderDetailData.tracking_number ? (
                        <span>{orderDetailData?.tracking_number}</span>
                      ) : (
                        <>
                          <input
                            placeholder="운송장 번호 입력"
                            value={trackingNumber ?? ''}
                            className="w-[200px] rounded-md border p-2"
                            onChange={(e) => setTrackingNumber(e.target.value)}
                          />
                          <AdminButton
                            size="sm"
                            className="btn1 h-[36px]"
                            onClick={handlePatchTracking}
                          >
                            등록
                          </AdminButton>
                        </>
                      )}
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
