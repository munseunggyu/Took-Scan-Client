'use client'

import { getGuestOrder, getOrderDetail } from '@/api'
import { PaymentLabel } from '@/app/(nonRoot)/profile/order/_components/PaymentLabel'
import { StepNav } from '@/components/Order/StepNav'
import { steps } from '@/utils/order'
import { useQuery } from '@tanstack/react-query'
import { Button, Icon, Tag } from '@tookscan/components'
import { useCopy, useModal, useToast } from '@tookscan/hooks'
import { formatWon } from '@tookscan/utils'
import domtoimage from 'dom-to-image'
import { useRef } from 'react'

export const OrderInfo = ({
  orderId,
  name,
}: {
  orderId: number | string
  name?: string
}) => {
  const copy = useCopy()
  const orderInfoRef = useRef<HTMLDivElement>(null)
  const { showToast } = useToast()
  const { closeModal } = useModal()

  const { data } = useQuery({
    queryKey: name ? ['guestOrder', name, orderId] : ['order', orderId],
    queryFn: () =>
      name
        ? getGuestOrder(name, String(orderId))
        : getOrderDetail(Number(orderId)),
  })

  const orderData = data?.data

  if (!orderData) return <p></p>

  const currentStatus = orderData.order_status
    ? orderData.order_status.trim().toUpperCase()
    : ''

  const currentStepIndex = Math.max(
    steps.findIndex(
      (step) => step.value.trim().toUpperCase() === currentStatus
    ),
    0
  )

  const orderDetails = [
    { label: '주문 일시', value: orderData.order_date },
    { label: '주문자 명', value: orderData.receiver_name },
    ...(orderData.receiver_name !== ''
      ? [{ label: '배송 정보', value: orderData.address }]
      : []),
    { label: '주문 상품', value: orderData.document_description },
    {
      label: '상세 정보',
      value:
        orderData.order_status === 'APPLY_COMPLETED' ? (
          <span className="text-xs text-error">
            * 아래 제시된 견적은 예상 금액이며, 최종 결제 금액과는 다를 수
            있습니다.
          </span>
        ) : null,
    },
  ]

  const payment = [
    { label: '결제 금액', value: formatWon(orderData.payment_total || 0) },
    {
      label: '결제 수단',
      value: (
        <PaymentLabel
          label="결제수단"
          value={orderData.payment_method}
          easyPayment={orderData.easy_payment_provider}
        />
      ),
    },
  ]

  const handleSaveImage = async () => {
    try {
      window.scrollTo(0, 0)

      const element = orderInfoRef.current

      if (!element) {
        showToast(
          '주문 상세 정보를 찾을 수 없습니다. 페이지를 새로고침해주세요.',
          'error',
          'warning-2'
        )
        return
      }
      if (!orderInfoRef.current) {
        showToast('주문 상세 정보를 찾을 수 없습니다.', 'error', 'warning-2')
        return
      }

      const scale = 3
      const width = element.offsetWidth
      const height = element.offsetHeight

      const blob = await domtoimage.toBlob(element, {
        width: width * scale,
        height: height * scale,
        style: {
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          backgroundColor: 'white',
        },
      })

      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = `TookScan_주문_${orderData.document_description}.png`
      link.click()
    } catch (error) {
      showToast(
        '이미지 저장 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요.',
        'error',
        'warning-2'
      )
    }
  }

  return (
    <div
      className="flex w-full flex-col gap-6 overflow-y-auto p-4"
      style={{ maxHeight: 'calc(100vh - 4rem)' }}
      ref={orderInfoRef}
    >
      {/* 주문번호 */}
      <div className="flex items-center justify-between">
        <h2 className="whitespace-nowrap font-bold h2">주문번호</h2>
        <div className="flex flex-row gap-2">
          <span className="font-bold text-blue-primary h2">
            {orderData.order_number}
          </span>
          <button onClick={() => copy(orderData.order_number)}>
            <Icon
              id="duplicate"
              className="text-blue-primary"
              width={28}
              height={28}
            />
          </button>
        </div>
      </div>

      <hr className="border-t border-gray-200" />

      {/* 주문 상세 정보 */}
      <div className="detail-box flex flex-col gap-6">
        <div className="flex flex-col gap-6">
          {/* 진행 상태 네비게이션 */}
          <StepNav currentStepIndex={currentStepIndex} />
          {/* 주문 정보 */}

          {orderDetails.map((detail, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <Tag
                className="flex w-20 min-w-[3rem] flex-shrink-0 items-center justify-center whitespace-nowrap py-1 leading-none"
                size="md"
                variant="secondary"
                type="default"
              >
                {detail.label}
              </Tag>
              <p className="body2">{detail.value}</p>
            </div>
          ))}
        </div>

        {/* 상세 정보 */}
        <div>
          <div className="flex w-full flex-col items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-blue-secondary p-6">
            {orderData.documents.map((item, idx) => (
              <div key={idx} className="flex w-full justify-between">
                <p className="caption1">
                  {idx + 1}. {item.name}
                </p>
                <p className="whitespace-nowrap text-blue-primary caption1">
                  {formatWon(item.price)}
                </p>
              </div>
            ))}
          </div>

          {/* 결제 정보 */}
          {payment.map((detail, idx) => (
            <div
              key={idx}
              className="mt-4 flex items-center justify-end gap-4 pb-2"
            >
              <span className="flex h-full btn1">{detail.label}</span>
              <span className="flex h-full items-center justify-center whitespace-nowrap text-blue-primary h3">
                {detail.value}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-4 lg:flex-row">
        <Button
          variant="secondary"
          size="md"
          onClick={handleSaveImage}
          className="w-full flex-1"
        >
          <Icon id="save" width={24} height={24} />
          이미지 저장
        </Button>
        <Button
          variant="secondary"
          size="md"
          onClick={closeModal}
          className="w-full flex-1"
        >
          닫기
        </Button>
      </div>
    </div>
  )
}
