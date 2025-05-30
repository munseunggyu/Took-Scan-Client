'use client'

import { getOrderDetail } from '@/api'
import { CheckoutPage } from '@/components'
import { useQuery } from '@tanstack/react-query'
import { Button, Icon } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import { TossPaymentResult } from '../[orderId]/_components/TossPaymentResult.tsx'
import { OrderInfo } from './OrderInfo'
import { OrderItems } from './OrderItems'
import { OrderPayment } from './OrderPayment'
import { OrderSummary } from './OrderSummary'

interface OrderDetailContentProps {
  orderId: string
}

export function OrderDetailContent({ orderId }: OrderDetailContentProps) {
  const { openModal } = useModal()
  const { data } = useQuery({
    queryKey: ['order', orderId],
    queryFn: () => getOrderDetail(orderId),
  })

  if (!data) {
    return
  }

  const order = data.data

  const handlePayment = async () => {
    openModal(
      <CheckoutPage
        data={{
          id: `${order.id}`,
          order_number: order.order_number,
          payment_total: order.payment_total,
          documents: order.documents.map((doc) => ({
            ...doc,
            page: doc.page_count,
            price: doc.document_price,
          })),
          delivery_info: {
            email: order.email,
            phone_number: order.phone_number,
            receiver_name: order.receiver_name,
          },
        }}
      />
    )
  }

  return (
    <div className="bg-blue-secondary">
      {/* 1. 요약 섹션 */}
      <div className="mx-auto mb-4 max-w-3xl bg-white px-6 py-8">
        <OrderSummary order={order} />
        {order.order_status === 'PAYMENT_WAITING' && (
          <div className="my-2 rounded bg-[rgba(255,94,71,0.10)] px-2 py-3">
            <div className="flex items-center">
              <Icon
                id="infoCircle"
                width={16}
                height={16}
                className="text-error opacity-50"
              />
              <p className="text-error btn2">최종 견적 금액이 나왔어요.</p>
            </div>

            <p className="caption2 ml-4 text-[#FF5E47]">
              기한 내 결제하지 않으면 자동으로 주문 취소되니 꼭 확인해주세요.
            </p>
          </div>
        )}
        {order.order_status === 'COMPANY_ARRIVED' && (
          <div className="my-2 rounded bg-[rgba(53,80,255,0.10)] px-2 py-3">
            <div className="flex items-center">
              <Icon
                id="infoCircle"
                width={16}
                height={16}
                className="text-[#3550FF] opacity-50"
              />
              <p className="btn2 text-[#3550FF]">
                보내주신 책이 잘 도착했어요.
              </p>
            </div>

            <p className="caption2 ml-4 text-[#3550FF]">
              책을 확인하고 견적 금액을 보내드릴 예정이니, 조금만 기다려주세요!
            </p>
          </div>
        )}
        {order.order_status === 'APPLY_COMPLETED' && (
          <>
            <p className="text-text-alternative caption1 mt-1">
              *툭스캔 사무실에 책이 도착하기 전까지 주문을 수정할 수 있어요.
            </p>
            <div className="my-2 rounded bg-[rgba(255,94,71,0.10)] px-2 py-3">
              <div className="flex items-center">
                <Icon
                  id="infoCircle"
                  width={16}
                  height={16}
                  className="text-error opacity-50"
                />
                <p className="text-error btn2">
                  책을 툭스캔 사무실로 보내주세요!
                </p>
              </div>

              <p className="caption2 ml-4 text-[#FF5E47]">
                {order.delivery_expiration_date.split(' ')[0]} 까지 책이
                도착하지 않으면 자동으로 주문이 취소되니 잊지말고 꼭 보내주세요!
              </p>
            </div>
          </>
        )}
      </div>
      {/* 2. 주문 정보 섹션 */}

      <div className="mx-auto mb-4 max-w-3xl bg-white px-6 py-4">
        <OrderInfo order={order} />
      </div>
      {/* 3. 주문 내역 섹션 */}

      <div className="mx-auto mb-4 max-w-3xl bg-white px-6 py-4">
        <OrderItems order={order} />
      </div>
      {/* 4. 최종 금액 섹션 */}

      <div className="mx-auto mb-4 max-w-3xl bg-white px-6 py-8">
        <OrderPayment order={order} />
        {order.receipt_url && (
          <Button
            variant="tertiary"
            type="button"
            size="md"
            className="mt-4 w-full"
            onClick={() => window.open(order.receipt_url as string, '_blank')}
          >
            영수증 받기
          </Button>
        )}
      </div>
      {/* 5. 주문 액션 버튼 */}
      {order.order_status === 'PAYMENT_WAITING' && (
        <div className="fixed bottom-0 left-0 w-full">
          <Button
            type="button"
            variant="primary"
            className="h-[70px] w-full rounded-none"
            onClick={handlePayment}
          >
            <span className="h2">
              {order.payment_total.toLocaleString()}원 결제하기
            </span>
          </Button>
        </div>
      )}
      <TossPaymentResult orderId={orderId} orderNumber={order.order_number} />
    </div>
  )
}
