'use client'

import { InfoField } from '@/components/common'
import type { OrderStatus } from '@tookscan/types'
import { AdminOrderTag } from '.'
import { ADMIN_ORDER_STATUS_STEPS } from '../_utils/adminOrderStatus'

interface Props {
  orderNumber?: string
  orderStatus?: OrderStatus
  isAsInProgress: boolean
}

export const OrderInfoDetail = ({
  orderNumber,
  orderStatus,
  isAsInProgress,
}: Props) => {
  const selectedStatus = ADMIN_ORDER_STATUS_STEPS.find(
    (step) => step.value === orderStatus
  )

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
                <span>{selectedStatus?.label}</span>
                <AdminOrderTag
                  status={orderStatus as Exclude<OrderStatus, 'ALL_COMPLETED'>}
                />
                {isAsInProgress && <AdminOrderTag status={'AS'} />}
              </div>
            ),
          },
        ],
      ]}
    ></InfoField>
  )
}
