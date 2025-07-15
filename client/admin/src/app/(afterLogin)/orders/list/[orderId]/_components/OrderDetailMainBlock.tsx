'use client'
import {
  useDeleteOrder,
  useGetOrderDeliverOverviews,
  useGetOrderDetail,
} from '@/api/orders'
import WriteMemoModal from '@/app/_components/WriteMemoModal'
import { AdminAltModal, InfoField } from '@/components/ui'
import { AdminButton } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import { formatPhone } from '@tookscan/utils'
import {
  AdminOrderTag,
  DocumentsInfo,
  OrderActionButton,
  OrderPriceInfo,
} from '.'

interface Props {
  orderId: string
}
export const orderStatusSteps = [
  {
    label: '주문 완료',
    value: 'APPLY_COMPLETED',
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
    label: '스캔 완료',
    value: 'ALL_COMPLETED',
  },
  {
    label: '주문 취소',
    value: 'CANCEL',
  },
]
export const OrderDetailMainBlock = ({ orderId }: Props) => {
  const { data: deliverData } = useGetOrderDeliverOverviews({ orderId })
  const { data: orderDetailData } = useGetOrderDetail({ orderId })
  const { mutateAsync: deleteOrder } = useDeleteOrder()
  const { openModal, closeModal } = useModal()
  const handleWriteMemoModal = () => {
    openModal(
      <WriteMemoModal
        onClose={closeModal}
        orderId={orderId}
        onSuccess={closeModal}
        memo={orderDetailData?.order_memo}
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
  return (
    <div>
      <InfoField
        title="정보 상세"
        rows={[
          [
            { label: '주문번호', content: orderDetailData?.order_number },
            {
              label: '주문 상태',
              content: (
                <div className="flex items-center gap-2">
                  {
                    orderStatusSteps.find(
                      (step) => step.value === orderDetailData?.order_status
                    )?.label
                  }
                  <AdminOrderTag
                    status={orderDetailData?.order_status || 'APPLY_COMPLETED'}
                  />
                </div>
              ),
            },
          ],
        ]}
      />
      <InfoField
        title="1. 주문자 기본 정보"
        rows={[
          [
            { label: '주문 일시', content: orderDetailData?.created_at },
            { label: '결제 일시', content: orderDetailData?.arroved_at ?? '-' },
          ],
        ]}
      />
      <InfoField
        title="2. 주문자 정보"
        rows={[
          [
            {
              label: '이름',
              content: deliverData?.delivery_info?.receiver_name,
            },
          ],
          [
            {
              label: '휴대폰 번호',
              content: formatPhone(
                deliverData?.delivery_info?.phone_number || ''
              ),
            },
            {
              label: '이메일 주소',
              content: deliverData?.delivery_info?.email,
            },
          ],
          [
            {
              label: '배송지 주소',
              content: deliverData?.delivery_info?.address?.zone_code
                ? `(${deliverData?.delivery_info?.address?.zone_code}) / ${deliverData?.delivery_info?.address?.address_name} ${deliverData?.delivery_info?.address?.address_detail} / ${deliverData?.delivery_info?.request}`
                : '-',
            },
          ],
        ]}
      />
      <DocumentsInfo documents={orderDetailData?.documents} />
      <OrderPriceInfo paymentInfo={orderDetailData?.payment_info} />

      <div>
        <InfoField
          title="5. 기타"
          rows={[
            [{ label: 'AS 여부', content: orderDetailData?.order_memo }],
            [{ label: '주문 메모', content: orderDetailData?.order_memo }],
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
          <AdminButton className="w-[116px]" size="md">
            수정
          </AdminButton>
        )}
        <OrderActionButton
          orderId={orderId}
          finalPaymentAmount={orderDetailData?.payment_info.total_price}
          orderStatus={orderDetailData?.order_status || 'APPLY_COMPLETED'}
        />
      </div>
    </div>
  )
}
