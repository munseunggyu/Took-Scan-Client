/* eslint-disable max-lines */
'use client'

import { loadTossPayments } from '@/api'
import paymentComplete from '@/assets/images/order/paymentComplete.svg'
import paymentFailure from '@/assets/images/order/paymentFailure.svg'
import { CheckoutPage } from '@/components'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Button } from '@tookscan/components'
import { useModal, useToast } from '@tookscan/hooks'
import type { EasyPaymentProvider, PaymentMethod } from '@tookscan/types'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'

const getPaymentProviderLabel = (provider: EasyPaymentProvider): string => {
  switch (provider) {
    case 'TOSS_PAY':
      return '토스페이'
    case 'NAVER_PAY':
      return '네이버페이'
    case 'SAMSUNG_PAY':
      return '삼성페이'
    case 'APPLE_PAY':
      return '애플페이'
    case 'L_PAY':
      return 'L페이'
    case 'KAKAO_PAY':
      return '카카오페이'
    case 'PIN_PAY':
      return '핀페이'
    case 'PAYCO':
      return '페이코'
    case 'SSG_PAY':
      return 'SSG페이'
    default:
      return null
  }
}

const getPaymentMethodLabel = (method: PaymentMethod): string => {
  switch (method) {
    case 'CARD':
      return '카드'
    case 'VIRTUAL_ACCOUNT':
      return '가상계좌'
    case 'EASY_PAYMENT':
      return '간편결제'
    case 'ACCOUNT_TRANSFER':
      return '계좌이체'
    case 'ETC':
    default:
      return '기타'
  }
}

type TossPaymentResultProps = {
  orderId: string
  orderName: string
  orderNumber: string
  paymentTotal: number
  customerEmail: string
  customerName: string
  customerMobilePhone: string
}

export const TossPaymentResult = ({
  orderId,
  orderName,
  orderNumber,
  paymentTotal,
  customerEmail,
  customerName,
  customerMobilePhone,
}: TossPaymentResultProps) => {
  const router = useRouter()
  const queryClient = useQueryClient()
  const { openModal } = useModal()
  const { showToast } = useToast()
  const searchParams = useSearchParams()

  const paymentKey = searchParams.get('paymentKey')
  const requestData = { order: orderNumber, amount: paymentTotal, paymentKey }

  const { data, isPending, isSuccess, isError } = useQuery({
    queryKey: ['Toss Payment', requestData.order],
    queryFn: () => loadTossPayments(requestData),
    enabled: !!requestData.order && !!requestData.amount,
  })

  const paymentResult = data?.data

  const handlePayment = async () => {
    openModal(
      <CheckoutPage
        orderName={orderName}
        orderNumber={orderNumber}
        paymentTotal={paymentTotal}
        customerEmail={customerEmail}
        customerName={customerName}
        customerMobilePhone={customerMobilePhone}
        customerKey={paymentResult.customer_key}
      />
    )
  }

  useEffect(() => {
    if (data && data.data.payment_result === true) {
      queryClient.invalidateQueries({ queryKey: ['order'] })
    }
    if (isError) {
      showToast('잠시 후 다시 시도해주세요.', 'error')
    }
  }, [data, isError, queryClient, showToast])

  if (isPending)
    return (
      <div className="bg-blue-secondary flex h-[calc(100vh-64px)] flex-col lg:h-max" />
    )

  if (data && data.data.payment_result === false)
    return (
      <div className="bg-blue-secondary flex h-[calc(100vh-64px)] flex-col items-center justify-between lg:h-max lg:bg-transparent">
        <div className="w-full px-6 pb-[50px] pt-8">
          <div className="w-[335px] rounded-b-2xl rounded-t-[4px] bg-white px-5 py-6 text-center shadow-md lg:w-full lg:shadow-none">
            <h1 className="title2 mb-2 text-[#111]">결제 실패</h1>
            <p className="text-error body1">
              결제가 정상적으로 처리되지 않았습니다.
            </p>
            <Image
              src={paymentFailure}
              alt="결제 실패 이미지"
              width={272}
              height={188}
              className="mx-auto my-8"
            />
            <div className="mb-2 flex justify-between border-b border-dashed border-[#d8d8d8] pb-2">
              <p className="text-black-500 body1">주문번호</p>
              <p className="text-black-700 body1">
                #{paymentResult.order_number}
              </p>
            </div>
            <div className="mt-4 flex flex-col space-y-3">
              <div className="flex justify-between">
                <p className="text-black-500 body1">실패사유</p>
                <p className="text-black-700 body1">
                  {paymentResult.fail_reason}
                </p>
              </div>
              <div className="flex justify-between">
                <p className="text-black-500 body1">결제수단</p>
                <p className="text-black-700 body1">
                  {getPaymentProviderLabel(paymentResult.easy_payment_provider)
                    ? `${getPaymentProviderLabel(
                        paymentResult.easy_payment_provider
                      )}/`
                    : ''}
                  {getPaymentMethodLabel(paymentResult.method)}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-b-[4px] rounded-t-2xl border-t border-dashed border-t-[#d8d8d8] bg-white py-5 shadow-xl lg:rounded-none lg:shadow-none">
            <p className="btn1 text-black-500 text-center">
              일시적인 오류로 인해 결제가 완료되지 않았습니다. <br /> 문제가
              계속될 경우, 툭스캔 고객센터로 문의해 주세요.
            </p>
          </div>
        </div>
        <div className="flex w-full flex-col justify-center gap-3 px-6 py-5 lg:flex-row-reverse lg:gap-2">
          <Button
            variant="primary"
            size="md"
            onClick={handlePayment}
            className="w-full lg:w-[200px]"
          >
            다시 결제하기
          </Button>
          <Button
            variant="secondary"
            size="md"
            onClick={() =>
              window.open('https://pf.kakao.com/_uxixexln/chat', '_blank')
            }
            className="w-full lg:w-[200px]"
          >
            고객센터 문의
          </Button>
        </div>
      </div>
    )

  if (isSuccess)
    return (
      <div className="bg-blue-secondary flex h-[calc(100vh-64px)] flex-col items-center justify-between lg:h-max lg:bg-transparent">
        <div className="px-6 pb-[50px] pt-8 lg:w-full">
          <div className="w-[335px] rounded-b-2xl rounded-t-[4px] bg-white px-5 py-6 text-center shadow-md lg:w-full lg:shadow-none">
            <h1 className="title2 mb-2 text-[#111]">결제 완료</h1>
            <p className="body1 text-[#5592FC]">
              툭스캔의 비대면 스캔 서비스가 시작됩니다!
            </p>
            <Image
              src={paymentComplete}
              alt="결제 완료 이미지"
              width={272}
              height={188}
              className="mx-auto my-8"
            />
            <div className="mb-2 flex justify-between border-b border-dashed border-[#d8d8d8] pb-2">
              <p className="text-black-500 body1">주문번호</p>
              <p className="text-black-700 body1">
                #{paymentResult.order_number}
              </p>
            </div>
            <div className="mt-4 flex flex-col space-y-3">
              <div className="flex justify-between">
                <p className="text-black-500 body1">결제일시</p>
                <p className="text-black-700 body1">
                  {paymentResult.approved_at}
                </p>
              </div>
              <div className="flex justify-between">
                <p className="text-black-500 body1">결제수단</p>
                <p className="text-black-700 body1">
                  {getPaymentProviderLabel(paymentResult.easy_payment_provider)
                    ? `${getPaymentProviderLabel(
                        paymentResult.easy_payment_provider
                      )}/`
                    : ''}
                  {getPaymentMethodLabel(paymentResult.method)}
                </p>
              </div>
              <div className="flex justify-between">
                <p className="text-black-500 body1">결제금액</p>
                <p className="text-black-700 body1">
                  {paymentResult.total_amount.toLocaleString()}원
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-b-[4px] rounded-t-2xl border-t border-dashed border-t-[#d8d8d8] bg-white py-5 shadow-xl lg:rounded-none lg:shadow-none">
            <p className="btn1 text-black-500 text-center">
              열심히 스캔해서 배송해드릴게요!
            </p>
          </div>
        </div>
        <div className="flex w-full flex-col justify-center gap-3 px-6 py-5 lg:flex-row-reverse lg:gap-2">
          <Button
            variant="primary"
            size="md"
            onClick={() => router.replace(`/profile/order/${orderId}`)}
            className="w-full lg:w-[200px]"
          >
            주문 상세 보기
          </Button>
          <Button
            variant="secondary"
            size="md"
            onClick={() => router.replace('/')}
            className="w-full lg:w-[200px]"
          >
            홈으로 이동
          </Button>
        </div>
      </div>
    )
}
