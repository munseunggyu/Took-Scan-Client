'use client'

import { InfoField } from '@/components/common'
import { OrderStatusDropdown } from '@/components/order'
import { AdminButton } from '@tookscan/components'
import type { OrderStatus } from '@tookscan/types'
import { useState } from 'react'
import { AdminOrderTag } from '.'
import { orderStatusSteps } from './OrderDetailMainBlock'

interface Props {
  orderNumber?: string
  orderStatus?: OrderStatus
  editMode: boolean
}
export const OrderInfoDetail = ({
  orderNumber,
  orderStatus: initialOrderStatus,
  editMode,
}: Props) => {
  const [changeMode, setChangeMode] = useState(false)
  const [orderStatus, setOrderStatus] = useState<OrderStatus>(
    initialOrderStatus || 'APPLY_COMPLETED'
  )
  const selectedStatus = orderStatusSteps.find(
    (step) => step.value === orderStatus
  )
  const handleChangeMode = () => {
    setChangeMode(!changeMode)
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
