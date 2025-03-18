'use client'

import { getGuestOrder, getOrderDetail } from '@/api'
import { PaymentLabel } from '@/app/(nonRoot)/profile/order/_components/PaymentLabel'
import { StepNav } from '@/components/Order/StepNav'
import { steps } from '@/utils/order'
import { useQuery } from '@tanstack/react-query'
import { Button, Tag } from '@tookscan/components'
import { useCopy, useModal, useToast } from '@tookscan/hooks'
import { formatWon } from '@tookscan/utils'
import domtoimage from 'dom-to-image'
import { useRef } from 'react'

const restoreOptions = [
  { type: 'DISCARD', title: '버려줘요', price: 0 },
  { type: 'RAW', title: '낱장', price: 0 },
  { type: 'SPRING', title: '스프링', price: 4000 },
]

export const OrderInfo = ({
  orderId,
  name,
}: {
  orderId: string
  name?: string
}) => {
  const copy = useCopy()
  const orderInfoRef = useRef<HTMLDivElement>(null)
  const { showToast } = useToast()
  const { closeModal } = useModal()

  const { data } = useQuery({
    queryKey: name ? ['guestOrder', name, orderId] : ['order', orderId],
    queryFn: () =>
      name ? getGuestOrder(name, orderId) : getOrderDetail(orderId),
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
    { label: '이메일', value: orderData.user_info.email },

    ...(orderData.receiver_name !== '' && orderData.delivery_price > 0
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

  const payment = {
    detail: [
      {
        label: (
          <div className="flex flex-row items-center gap-2">상품 금액</div>
        ),
        value: formatWon(
          orderData.documents?.reduce(
            (sum, doc) => sum + (doc.price || 0),
            0
          ) || 0
        ),
      },
      ...(orderData.discount_price && orderData.discount_price > 0
        ? [
            {
              label: (
                <div>
                  <div className="flex flex-row items-center gap-2 text-blue-primary caption1">
                    할인 금액
                  </div>
                  <div className="flex flex-row">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        opacity="0.3"
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M8.00002 2.65216L10.351 1.51432L11.4206 3.89717L13.953 4.53674L13.2407 7.04964L14.7695 9.16736L12.6086 10.6345L12.4185 13.2395L9.8201 12.9743L8.00002 14.8477L6.17994 12.9743L3.58154 13.2395L3.39142 10.6345L1.23051 9.16736L2.75931 7.04964L2.04701 4.53674L4.57939 3.89717L5.64899 1.51432L8.00002 2.65216Z"
                        fill="#5592FC"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M6.60729 10.2656L10.4261 6.1997L9.52756 5.30111L5.7087 9.36703L6.60729 10.2656Z"
                        fill="#5592FC"
                      />
                      <path
                        opacity="0.3"
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M8.76374 9.88169C8.76374 9.24844 9.27629 8.73603 9.9094 8.73603C10.5413 8.73603 11.0551 9.24844 11.0551 9.88169C11.0551 10.5149 10.5413 11.0273 9.9094 11.0273C9.27629 11.0273 8.76374 10.5149 8.76374 9.88169Z"
                        fill="#5592FC"
                      />
                      <path
                        opacity="0.3"
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M6.09055 4.91962C6.72249 4.91962 7.23621 5.43203 7.23621 6.06528C7.23621 6.69969 6.72249 7.21094 6.09055 7.21094C5.45744 7.21094 4.94489 6.69969 4.94489 6.06528C4.94489 5.43203 5.45744 4.91962 6.09055 4.91962Z"
                        fill="#5592FC"
                      />
                    </svg>
                    <div className="text-blue-primary caption2">
                      {orderData.coupon_name}
                    </div>
                  </div>
                </div>
              ),
              value: (
                <span className="text-blue-primary">
                  - {formatWon(orderData.discount_price)}
                </span>
              ),
            },
          ]
        : []),
      {
        label: (
          <div className="flex flex-row items-center gap-2 caption1">
            배송비
          </div>
        ),
        value: formatWon(orderData.delivery_price || 0),
      },
    ],
    final: [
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
    ],
  }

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
    // max-h와 overflow-y-auto를 제거하여 전체 콘텐츠가 렌더링되도록 함
    <div
      className="flex w-full flex-col gap-6 p-4"
      ref={orderInfoRef}
      style={{ width: '4' }}
    >
      {/* 주문번호 */}
      <div className="flex items-center justify-between">
        <h2 className="whitespace-nowrap font-bold h3">주문번호</h2>
        <div className="flex flex-row gap-2">
          <span className="font-bold text-blue-primary h3">
            {orderData.order_number}
          </span>
          <button onClick={() => copy(orderData.order_number)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                opacity="0.3"
                d="M10.665 3.99935H6.0013C4.89673 3.99935 4.0013 4.89478 4.0013 5.99935V10.6631C3.13587 10.6204 2.66797 10.1131 2.66797 9.21147V4.12056C2.66797 3.17769 3.17964 2.66602 4.12251 2.66602H9.21342C10.1151 2.66602 10.6224 3.13392 10.665 3.99935Z"
                fill="#5592FC"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.78658 5.33398H11.8775C12.8204 5.33398 13.332 5.84566 13.332 6.78853V11.8794C13.332 12.8223 12.8204 13.334 11.8775 13.334H6.78658C5.84371 13.334 5.33203 12.8223 5.33203 11.8794V6.78853C5.33203 5.84566 5.84371 5.33398 6.78658 5.33398Z"
                fill="#5592FC"
              />
            </svg>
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
              {detail.label !== '상세 정보' && (
                <Tag
                  className="flex items-center justify-center whitespace-nowrap py-1"
                  size="md"
                  variant="secondary"
                  type="default"
                >
                  {detail.label}
                </Tag>
              )}
              <p className="body2">{detail.value}</p>
            </div>
          ))}
        </div>

        {/* 상세 정보 */}
        <div className="-mt-4 flex flex-col items-end justify-end">
          <div className="flex w-full flex-col items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-blue-secondary p-6">
            {orderData.documents.map((item, idx) => (
              <div
                key={idx}
                className="flex w-full justify-between whitespace-nowrap"
              >
                <p className="caption1">
                  {idx + 1}. {item.name} / {item.page}page /{' '}
                  {restoreOptions.find(
                    (opt) => opt.type === item.recovery_option
                  )?.title || item.recovery_option}
                </p>
                <p className="whitespace-nowrap text-blue-primary caption1">
                  {formatWon(item.price)}
                </p>
              </div>
            ))}
          </div>

          {/* 결제 정보 */}
          <div className="flex w-full flex-col justify-between">
            <div className="flex w-full flex-col gap-2 pt-4 caption1">
              {payment.detail.map((detail, idx) => (
                <div
                  key={idx}
                  className="flex w-full items-center justify-between gap-4"
                >
                  <span className="flex h-full">{detail.label}</span>
                  <span className="flex h-full items-center justify-center whitespace-nowrap">
                    {detail.value}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex w-full flex-col gap-2 pt-4">
              {payment.final.map((detail, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-4"
                >
                  <span className="flex h-full btn1">{detail.label}</span>
                  <span className="flex h-full items-center justify-center whitespace-nowrap text-blue-primary h3">
                    {detail.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 하단 버튼 */}
      <div className="flex flex-col gap-4 lg:flex-row">
        <Button
          variant="secondary"
          size="md"
          onClick={handleSaveImage}
          className="w-full flex-1"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M14.1654 3.33398H4.9987C3.99129 3.33398 3.33203 3.91732 3.33203 5.00065V15.0007C3.33203 16.084 3.99129 16.6673 4.9987 16.6673H14.9987C15.9987 16.6673 16.6654 16.084 16.6654 15.0007V6.00657C16.6654 5.89607 16.6215 5.79009 16.5433 5.71195L14.1654 3.33398ZM14.1654 9.16732H5.83203V3.33398H14.1654V9.16732Z"
              fill="#5592FC"
            />
            <path
              opacity="0.3"
              d="M12.0833 3.33398H10.4167C10.1865 3.33398 10 3.52053 10 3.75065V7.08398C10 7.3141 10.1865 7.50065 10.4167 7.50065H12.0833C12.3135 7.50065 12.5 7.3141 12.5 7.08398V3.75065C12.5 3.52053 12.3135 3.33398 12.0833 3.33398Z"
              fill="#5592FC"
            />
          </svg>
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
