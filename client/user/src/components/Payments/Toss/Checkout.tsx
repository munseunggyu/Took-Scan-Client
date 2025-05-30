'use client'

import type { Order } from '@/types'
import { devConsole } from '@tookscan/utils'
import type { TossPaymentsWidgets } from '@tosspayments/tosspayments-sdk'
import { ANONYMOUS, loadTossPayments } from '@tosspayments/tosspayments-sdk'
import { useEffect, useMemo, useState } from 'react'

const clientKey = process.env.NEXT_PUBLIC_TOSS_PAYMENT_CLIENT_KEY ?? ''

interface CheckoutPageProps {
  data: Pick<
    Order,
    'payment_total' | 'order_number' | 'documents' | 'delivery_info' | 'id'
  >
}

export function CheckoutPage({ data }: CheckoutPageProps) {
  const [ready, setReady] = useState(false)
  const [widgets, setWidgets] = useState<TossPaymentsWidgets | null>(null)

  const customerKey = 'tookscan_customer_key' // TODO: 고객 식별자로 교체

  const amount = useMemo(
    () => ({
      currency: 'KRW',
      value: data.payment_total ?? 0,
    }),
    [data.payment_total]
  )

  useEffect(() => {
    async function fetchPaymentWidgets() {
      const tossPayments = await loadTossPayments(clientKey)
      const widgets = tossPayments.widgets({
        customerKey: ANONYMOUS, // TODO: 고객 식별자로 교체
      })
      setWidgets(widgets)
    }

    fetchPaymentWidgets()
  }, [clientKey, customerKey])

  useEffect(() => {
    async function renderPaymentWidgets() {
      if (widgets == null) {
        return
      }
      // ------ 주문의 결제 금액 설정 ------
      await widgets.setAmount(amount)

      await Promise.all([
        // ------  결제 UI 렌더링 ------
        widgets.renderPaymentMethods({
          selector: '#payment-method',
          variantKey: 'DEFAULT',
        }),
        // ------  이용약관 UI 렌더링 ------
        widgets.renderAgreement({
          selector: '#agreement',
          variantKey: 'AGREEMENT',
        }),
      ])

      setReady(true)
    }

    renderPaymentWidgets()
  }, [widgets])

  useEffect(() => {
    if (widgets == null) {
      return
    }

    widgets.setAmount(amount)
  }, [widgets, amount])

  return (
    <div className="wrapper">
      <div className="box_section">
        {/* 결제 UI */}
        <div id="payment-method" />
        {/* 이용약관 UI */}
        <div id="agreement" />

        {/* 결제하기 버튼 */}
        <button
          className="bg-toss-secondary btn1 w-full rounded-2xl py-4 text-white"
          disabled={!ready}
          onClick={async () => {
            try {
              // ------ '결제하기' 버튼 누르면 결제창 띄우기 ------
              // 결제를 요청하기 전에 orderId, amount를 서버에 저장하세요.
              // 결제 과정에서 악의적으로 결제 금액이 바뀌는 것을 확인하는 용도입니다.
              await widgets?.requestPayment({
                orderId: data.order_number,
                orderName: data.documents[0].name,
                customerEmail: data.delivery_info.email,
                customerName: data.delivery_info.receiver_name,
                customerMobilePhone: data.delivery_info.phone_number,
                // 추후 상세페이지 이동
                successUrl: `${window.location.origin}/profile/order/${data.id}`,
                failUrl: `${window.location.origin}/profile/order/${data.id}`,
              })
              // 결제창 닫기
            } catch (error) {
              // 에러 처리하기
              devConsole.error(error)
            }
          }}
        >
          결제하기
        </button>
      </div>
    </div>
  )
}
