'use client'

import { usePostOrderStatus } from '@/api/orders'
import { InfoField } from '@/components/common'
import { OrderStatusDropdown } from '@/components/order'
import { AdminButton } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import type { OrderStatus } from '@tookscan/types'
import { useEffect, useState } from 'react'
import { AdminOrderTag, PaymentApplyModal } from '.'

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
    index: 1,
  },
  {
    label: '업체 도착',
    value: 'COMPANY_ARRIVED',
    index: 2,
  },
  {
    label: '결제 대기',
    value: 'PAYMENT_WAITING',
    index: 3,
  },
  {
    label: '결제 완료',
    value: 'PAYMENT_COMPLETED',
    index: 4,
  },
  {
    label: '스캔 완료',
    value: 'SCAN_COMPLETED',
    index: 5,
  },
  {
    label: '복원 작업',
    value: 'RECOVERY_IN_PROGRESS',
    index: 5,
  },
  {
    label: '택배 대기',
    value: 'POST_WAITING',
    index: 6,
  },
  {
    label: '스캔 완료',
    value: 'ALL_COMPLETED',
    index: 7,
  },
  {
    label: '주문 취소',
    value: 'CANCEL',
    index: 8,
  },
]
export const OrderInfoDetail = ({
  orderNumber,
  orderStatus: initialOrderStatus,
  orderId,
}: Props) => {
  const [editMode, setEditMode] = useState(false)
  const { openModal, closeModal } = useModal()
  const [changeMode, setChangeMode] = useState(false)
  const [orderStatus, setOrderStatus] = useState<OrderStatus>(
    initialOrderStatus || 'APPLY_COMPLETED'
  )
  const { mutate: changeOrderStatus } = usePostOrderStatus()

  const selectedStatus = orderStatusSteps.find(
    (step) => step.value === orderStatus
  )
  const currentStatusIndex = orderStatusSteps.find(
    (step) => step.value === initialOrderStatus
  )?.index

  const handleOpenPaymentApplyModal = () => {
    openModal(<PaymentApplyModal onClose={closeModal} orderId={orderId} />)
  }

  const handleChangeOrderStatus = async () => {
    changeOrderStatus({
      orderIds: [orderId],
      status: orderStatus,
    })
  }
  const handleChangeMode = () => {
    if (changeMode) {
      if (
        currentStatusIndex &&
        currentStatusIndex <= 3 &&
        selectedStatus?.index &&
        selectedStatus.index > 3
      ) {
        handleOpenPaymentApplyModal()
      } else {
        handleChangeOrderStatus()
      }
    }
    setChangeMode(!changeMode)
  }
  useEffect(() => {
    setOrderStatus(initialOrderStatus || 'APPLY_COMPLETED')
  }, [initialOrderStatus, editMode])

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
    >
      <div className="flex justify-end">
        <AdminButton
          className="btn1 h-[36px]"
          variant="secondary"
          size="sm"
          onClick={() => setEditMode(!editMode)}
        >
          {editMode ? '완료' : '주문 상태 수정'}
        </AdminButton>
      </div>
    </InfoField>
  )
}
