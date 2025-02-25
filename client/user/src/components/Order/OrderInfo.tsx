'use client'

import { getGuestOrder, getOrderDetail } from '@/api'
import { PaymentLabel } from '@/app/(nonRoot)/profile/order/_components/PaymentLabel'
import { steps } from '@/utils/order'
import { useQuery } from '@tanstack/react-query'
import { Button, Icon, Tag } from '@tookscan/components'
import { useCopy } from '@tookscan/hooks'
import { formatWon } from '@tookscan/utils'
import html2canvas from 'html2canvas'
import React from 'react'

export const OrderInfo = ({
  orderId,
  name,
}: {
  orderId: number | string
  name?: string
}) => {
  const copy = useCopy()
  const { data } = useQuery({
    queryKey: name ? ['guestOrder', name, orderId] : ['order', orderId],
    queryFn: () =>
      name
        ? getGuestOrder(name, String(orderId))
        : getOrderDetail(Number(orderId)),
  })

  const orderData = data?.data

  if (!orderData) return <p>Loading...</p>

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
      const element = document.querySelector('.detail-box')
      if (!element) {
        alert('주문 상세 정보를 찾을 수 없습니다. 페이지를 새로고침해주세요.')
        return
      }

      const canvas = await html2canvas(element as HTMLElement)
      const link = document.createElement('a')
      link.href = canvas.toDataURL('image/png')
      link.download = `TookScan_주문_${orderData.document_description}.png`
      link.click()
    } catch (error) {
      console.error('이미지 저장 중 오류 발생:', error)
      alert('이미지 저장 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요.')
    }
  }

  return (
    <div className="flex w-full flex-col gap-6 p-4">
      {/* 주문번호 */}
      <div className="flex items-center justify-between">
        <h2 className="font-bold h2">주문번호</h2>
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
          <nav className="mb-4 flex items-center gap-1.5">
            {steps.map((step, idx) => (
              <React.Fragment key={step.value}>
                <span
                  className={
                    idx <= currentStepIndex
                      ? 'font-semibold text-blue-500'
                      : 'text-gray-500'
                  }
                >
                  {step.label}
                </span>
                {idx < steps.length - 1 && (
                  <span className="text-gray-400"> &gt; </span>
                )}
              </React.Fragment>
            ))}
          </nav>

          {/* 주문 정보 */}

          {orderDetails.map((detail, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <Tag
                className="w-20"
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
          <div className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-secondary p-6">
            {orderData.documents.map((item, idx) => (
              <div key={idx} className="flex w-full justify-between">
                <p className="caption1">
                  {idx + 1}. {item.name}
                </p>
                <p className="text-blue-primary caption1">
                  {formatWon(item.price)}
                </p>
              </div>
            ))}
          </div>

          {/* 결제 정보 */}
          {payment.map((detail, idx) => (
            <div key={idx} className="mt-4 flex items-center justify-end gap-4">
              <span className="flex h-full btn1">{detail.label}</span>
              <span className="flex h-full items-center justify-center text-blue-primary h3">
                {detail.value}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* 이미지 저장 버튼 */}
      <div className="flex space-x-4">
        <Button
          variant="secondary"
          size="md"
          onClick={handleSaveImage}
          className="w-full"
        >
          <Icon id="save" width={24} height={24} />
          이미지 저장
        </Button>
      </div>
    </div>
  )
}
