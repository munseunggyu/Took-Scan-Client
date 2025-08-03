/* eslint-disable max-lines */
'use client'

import { useOrderDetail } from '@/api'
import { BottomSheetModal } from '@/app/_components'
import { CheckoutPage } from '@/components'
import { Button, Icon } from '@tookscan/components'
import { useBottomSheet, useModal, useToast } from '@tookscan/hooks'
import { useParams, useSearchParams } from 'next/navigation'
import { OrderInfo } from '../_components/OrderInfo'
import { OrderItems } from '../_components/OrderItems'
import { OrderPayment } from '../_components/OrderPayment'
import { OrderSummary } from '../_components/OrderSummary'
import { TossPaymentResult } from './_components/TossPaymentResult.tsx'

export default function OrderDetailPage() {
  const { orderId } = useParams()
  const { openModal } = useModal()
  const { open: openSheet } = useBottomSheet()
  const { showToast } = useToast()
  const { data } = useOrderDetail(orderId as string)
  const searchParams = useSearchParams()

  const orderNumber = searchParams.get('order-number')
  const paymentTotal = Number(searchParams.get('payment-total'))
  const orderName = searchParams.get('order-name')
  const email = searchParams.get('email')
  const phoneNumber = searchParams.get('phone-number')
  const receiverName = searchParams.get('user-name')

  if (!data) {
    return
  }

  const order = data.data

  if (
    orderNumber &&
    paymentTotal &&
    orderName &&
    email &&
    phoneNumber &&
    receiverName
  ) {
    return (
      <TossPaymentResult
        orderId={orderId as string}
        orderName={orderName}
        orderNumber={orderNumber}
        paymentTotal={paymentTotal}
        customerEmail={email}
        customerName={receiverName}
        customerMobilePhone={phoneNumber}
      />
    )
  }

  const openOfficeAddress = () => {
    const copyOfficeAddress = async () => {
      await navigator.clipboard.writeText(order.order_number)
      showToast('주문 번호를 복사했어요!')
    }

    openSheet(
      <BottomSheetModal
        title="툭스캔 주소 안내"
        message={
          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="body2 text-text-normal">
                책을 아래 주소로 보내주세요
              </p>
              <button className="flex items-center" onClick={copyOfficeAddress}>
                <div className="flex h-4 w-4 items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="12"
                    fill="none"
                    viewBox="0 0 10 12"
                  >
                    <path
                      fill="#838A94"
                      d="M9.229 6.822v3.18c0 .727-.495 1.25-1.184 1.25h-4.55c-.683 0-1.184-.524-1.184-1.238V3.605c0-.71.5-1.237 1.172-1.237h4.575c.667 0 1.17.527 1.17 1.225q.002 1.614 0 3.23m-.768-.005V3.674c0-.348-.144-.5-.474-.5H3.554c-.333 0-.475.149-.475.498v6.272c0 .348.144.5.474.5h4.432c.333 0 .476-.15.476-.498z"
                    ></path>
                    <path
                      fill="#838A94"
                      d="M.772 4.337v-2.36c0-.699.503-1.226 1.17-1.227H5.76c.198 0 .364.147.39.337a.404.404 0 0 1-.267.451.6.6 0 0 1-.165.018l-3.711.001c-.323 0-.468.152-.468.494v4.744c0 .196-.101.343-.27.4a.355.355 0 0 1-.423-.153.53.53 0 0 1-.072-.257C.77 5.969.772 5.153.772 4.337"
                    ></path>
                  </svg>
                </div>
                <p className="btn1 text-text-alternative underline">
                  주소 복사
                </p>
              </button>
            </div>
            <div className="bg-black-50 flex flex-col gap-2 rounded-md p-[10px]">
              <div className="flex items-center gap-2">
                <p className="text-text-alternative body2 min-w-[82px]">
                  받는이
                </p>
                <p className="text-text-normal body2">
                  툭스캔({order.receiver_name}){' '}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <p className="text-text-alternative body2 min-w-[82px]">
                  연락처
                </p>
                <p className="text-text-normal body2">{order.phone_number}</p>
              </div>
              <div className="flex gap-2">
                <p className="text-text-alternative body2 min-w-[82px]">
                  책 보낼 주소
                </p>
                <p className="text-text-normal body2">
                  (22776) 인천시 서구 청라한울로 96, 321동 101호 툭스캔(
                  {order.receiver_name})
                </p>
              </div>
            </div>
          </div>
        }
        buttons={[{ label: '확인', variant: 'primary' }]}
      />
    )
  }

  const handlePayment = async () => {
    openModal(
      <CheckoutPage
        orderId={orderId as string}
        orderName={order.documents[0].name}
        orderNumber={order.order_number}
        paymentTotal={order.payment_total}
        customerEmail={order.email}
        customerName={order.receiver_name}
        customerMobilePhone={order.phone_number}
      />
    )
  }

  return (
    <div>
      <div className="bg-black-100">
        <div className="mx-auto max-w-3xl bg-white">
          <div className="px-6 pt-8">
            <h1 className="text-text-normal text-2xl font-bold">주문 상세</h1>
          </div>
        </div>
      </div>

      <div className="bg-black-100">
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
                <p className="text-error btn2">최종 견적 금액이 나왔어요!</p>
              </div>

              <p className="caption1 ml-4 text-[#FF5E47]">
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
                  보내주신 책이 툭스캔 사무실에 잘 도착했어요.
                </p>
              </div>

              <p className="caption1 ml-4 text-[#3550FF]">
                책을 확인하고 견적 금액을 보내드릴 예정이니, 조금만
                기다려주세요!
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

                <p className="caption1 ml-4 text-[#FF5E47]">
                  {order.delivery_expiration_date.split(' ')[0]} 까지 책이
                  도착하지 않으면 자동으로 주문이 취소되니 잊지말고 꼭
                  보내주세요!
                </p>
              </div>
              <button
                className="text-error ml-auto flex items-center"
                onClick={openOfficeAddress}
              >
                <p className="btn2"> 툭스캔 사무실 주소 확인하기</p>
                <Icon id="chevron-right" width={14} height={14} />
              </button>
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

        <div className="mx-auto max-w-3xl bg-white px-6 py-8">
          <OrderPayment order={order} />

          {order.receipt_url && (
            <>
              <Button
                variant="secondary"
                type="button"
                size="md"
                className="mt-7 w-full"
                onClick={() =>
                  window.open(order.receipt_url as string, '_blank')
                }
              >
                영수증 받기
              </Button>

              {order.order_status === 'CANCEL' && (
                <div className="my-5 rounded bg-[rgba(53,80,255,0.10)] p-3">
                  <div className="flex items-center">
                    <Icon
                      id="infoCircle"
                      width={14}
                      height={14}
                      className="text-[#3550FF] opacity-50"
                    />
                    <p className="btn2 text-[#3550FF]">
                      주문이 취소되어 차액을 환불해드렸어요.
                    </p>
                  </div>

                  <p className="caption1 ml-4 text-[#3550FF]">
                    자세한 내용은 영수증을 확인해주세요.
                  </p>
                </div>
              )}
            </>
          )}

          {/* 5. 주문 액션 버튼 */}
          {order.order_status === 'PAYMENT_WAITING' && (
            <Button
              type="button"
              variant="primary"
              size="md"
              className="mt-20 w-full"
              onClick={handlePayment}
            >
              {order.payment_total.toLocaleString()}원 결제하기
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
