'use client'

import { usePostOrderStatus } from '@/api/orders'
import { InfoField } from '@/components/common'
import { OrderStatusDropdown } from '@/components/order'
import { AdminButton } from '@tookscan/components'
import type { OrderStatus } from '@tookscan/types'
import { useState } from 'react'
import { AdminOrderTag } from '.'

interface Props {
  orderNumber?: string
  orderStatus?: OrderStatus
  editMode: boolean
  orderId: string
}
const orderStatusSteps = [
  {
    label: '주문 완료',
    value: 'APPLY_COMPLETED',
  },
  {
    label: '업체 도착',
    value: 'COMPANY_ARRIVED',
  },
  {
    label: '결제 대기',
    value: 'PAYMENT_WAITING',
  },
  {
    label: '결제 완료',
    value: 'PAYMENT_COMPLETED',
  },
  {
    label: '복원 작업',
    value: 'RECOVERY_IN_PROGRESS',
  },
  {
    label: '택배 대기',
    value: 'POST_WAITING',
  },
  {
    label: '스캔 완료',
    value: 'ALL_COMPLETED',
  },
  {
    label: '주문 취소',
    value: 'CANCEL',
  },
]
export const OrderInfoDetail = ({
  orderNumber,
  orderStatus: initialOrderStatus,
  editMode,
  orderId,
}: Props) => {
  const [changeMode, setChangeMode] = useState(false)
  const [orderStatus, setOrderStatus] = useState<OrderStatus>(
    initialOrderStatus || 'APPLY_COMPLETED'
  )
  const { mutate: changeOrderStatus } = usePostOrderStatus()
  const selectedStatus = orderStatusSteps.find(
    (step) => step.value === orderStatus
  )
  const handleChangeMode = () => {
    if (changeMode) {
      handleChangeOrderStatus()
    }
    setChangeMode(!changeMode)
  }
  const handleChangeOrderStatus = () => {
    changeOrderStatus({
      orderIds: [orderId],
      status: orderStatus,
    })
  }
  return (
    <InfoField
      title="정보 상세"
      rows={[
        [
          { label: '주문번호', content: orderNumber },
          {
            label: '주문 상태',
            content: (
              <div className="flex w-full items-center gap-2">
                {editMode ? (
                  <>
                    {changeMode ? (
                      <OrderStatusDropdown
                        orderStatus={orderStatus}
                        onChange={setOrderStatus}
                      />
                    ) : (
                      <span>{selectedStatus?.label}</span>
                    )}
                    <AdminButton
                      size="sm"
                      variant="secondary"
                      className="btn2 ml-auto h-[36px] w-[110px]"
                      onClick={handleChangeMode}
                    >
                      {changeMode ? '적용' : '변경'}
                    </AdminButton>
                  </>
                ) : (
                  <>
                    <span>{selectedStatus?.label}</span>
                    <AdminOrderTag status={orderStatus || 'APPLY_COMPLETED'} />
                  </>
                )}
              </div>
            ),
          },
        ],
      ]}
    />
  )
}
