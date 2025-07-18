'use client'
import { useDeleteOrder, useGetOrderDetail } from '@/api/orders'
import WriteMemoModal from '@/app/_components/WriteMemoModal'
import { AdminAltModal, InfoField } from '@/components/common'
import { AdminButton } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import { formatPhone } from '@tookscan/utils'
import { useState } from 'react'
import {
  DocumentsInfo,
  OrderActionButton,
  OrderBasicInfo,
  OrderInfoDetail,
  OrderPriceInfo,
} from '.'

interface Props {
  orderId: string
}

export const OrderDetailMainBlock = ({ orderId }: Props) => {
  const [editMode, setEditMode] = useState(false)
  const { data: orderDetailData } = useGetOrderDetail({ orderId })
  const { mutateAsync: deleteOrder } = useDeleteOrder()
  const { openModal, closeModal } = useModal()
  const handleEditMode = () => {
    setEditMode(!editMode)
  }
  const handleWriteMemoModal = () => {
    openModal(
      <WriteMemoModal
        onClose={closeModal}
        orderId={orderId}
        onSuccess={closeModal}
        memo={orderDetailData?.order_memo}
        isAsInProgress={orderDetailData?.is_as_in_progress}
      />
    )
  }

  const handleCancelOrder = () => {
    openModal(
      <AdminAltModal
        title="주문 취소"
        isError
        image="/images/cancel-image.png"
        description="주문 취소"
        handleChangeOrderStatus={() => {
          deleteOrder([orderId])
          closeModal()
        }}
        closeModal={closeModal}
      />
    )
  }

  if (!orderDetailData) return null

  return (
    <div>
      <OrderInfoDetail
        orderNumber={orderDetailData?.order_number}
        orderStatus={orderDetailData?.order_status}
        editMode={editMode}
      />
      <OrderBasicInfo
        created_at={orderDetailData?.created_at}
        arroved_at={orderDetailData?.arroved_at}
        orderStatus={orderDetailData?.order_status}
        orderId={orderId}
      />
      <InfoField
        title="2. 주문자 정보"
        rows={[
          [
            {
              label: '이름',
              content: orderDetailData?.user?.name,
            },
          ],
          [
            {
              label: '휴대폰 번호',
              content: formatPhone(orderDetailData?.user?.phone_number || ''),
            },
            {
              label: '이메일 주소',
              content: orderDetailData?.user?.email,
            },
          ],
          [
            {
              label: '배송지 주소',
              content: orderDetailData?.user?.address
                ? // ? `(${orderDetailData?.user?.address?.zone_code}) / ${orderDetailData?.user?.address?.address_name} ${orderDetailData?.user?.address?.address_detail} / ${orderDetailData?.user?.address?.request}`
                  orderDetailData?.user?.address
                : '-',
            },
          ],
        ]}
      />
      <DocumentsInfo
        documents={orderDetailData?.documents}
        orderStatus={orderDetailData?.order_status}
        orderId={orderId}
      />
      <OrderPriceInfo paymentInfo={orderDetailData?.payment_info} />

      <div>
        <InfoField
          title="5. 기타"
          rows={[
            [
              {
                label: 'AS 여부',
                content: orderDetailData?.is_as_in_progress
                  ? 'AS 작업 필요'
                  : '-',
              },
            ],
            [{ label: '메모', content: orderDetailData?.order_memo }],
          ]}
        >
          <div>
            <AdminButton
              className="btn1 h-[46px]"
              variant="secondary"
              size="md"
              onClick={handleWriteMemoModal}
            >
              메모 편집
            </AdminButton>
          </div>
        </InfoField>
      </div>

      <div className="flex items-center justify-center gap-2 py-5">
        {orderDetailData?.order_status !== 'CANCEL' && (
          <AdminButton
            className="border-error text-error w-[116px] border-[1px] bg-transparent"
            size="md"
            isError
            onClick={handleCancelOrder}
          >
            주문 취소
          </AdminButton>
        )}
        <AdminButton className="w-[116px]" size="md" variant="secondary">
          목록
        </AdminButton>
        {orderDetailData?.order_status !== 'CANCEL' && (
          <>
            {editMode && (
              <AdminButton
                className="border-error text-error w-[116px] border-[1px] bg-transparent"
                size="md"
                isError
                onClick={handleEditMode}
              >
                수정취소
              </AdminButton>
            )}
            <AdminButton
              className="w-[116px]"
              size="md"
              onClick={handleEditMode}
            >
              {editMode ? '저장' : '수정'}
            </AdminButton>
          </>
        )}
        {!editMode && (
          <>
            <OrderActionButton
              orderId={orderId}
              finalPaymentAmount={orderDetailData?.payment_info.total_price}
              orderStatus={orderDetailData?.order_status || 'APPLY_COMPLETED'}
            />
            {(orderDetailData?.order_status === 'RECOVERY_IN_PROGRESS' ||
              orderDetailData?.order_status === 'ALL_COMPLETED' ||
              orderDetailData?.order_status === 'POST_WAITING') && (
              <OrderActionButton
                orderId={orderId}
                finalPaymentAmount={orderDetailData?.payment_info.total_price}
                orderStatus={'ALL_COMPLETED'}
              />
            )}
          </>
        )}
      </div>
    </div>
  )
}
