'use client'

import { getGuestOrder } from '@/api'
import type { Order } from '@/types'
import { useQuery } from '@tanstack/react-query'
import { devConsole } from '@tookscan/utils'
import type { TossPaymentsWidgets } from '@tosspayments/tosspayments-sdk'
import { loadTossPayments } from '@tosspayments/tosspayments-sdk'
import { useEffect, useState } from 'react'

const clientKey = 'test_gck_docs_Ovk5rk1EwkEbP0W43n07xlzm'
const customerKey = '9o4P-TnRN8_BDs-YGr3_i'

interface CheckoutPageProps {
  lastPath: string
  data: Order
}

export function CheckoutPage({ lastPath, data }: CheckoutPageProps) {
  const [amount, setAmount] = useState({
    currency: 'KRW',
    value: 50_000,
  })
  const [ready, setReady] = useState(false)
  const [widgets, setWidgets] = useState<TossPaymentsWidgets | null>(null)

  const { data: orderData } = useQuery({
    queryKey: ['order', data.id],
    queryFn: () => getGuestOrder(data.receiver_name, data.order_number),
  })

  useEffect(() => {
    setAmount({
      currency: 'KRW',
      value: data.payment_total ?? 0,
    })
    async function fetchPaymentWidgets() {
      // ------  결제위젯 초기화 ------
      const tossPayments = await loadTossPayments(clientKey)
      // 회원 결제
      const widgets = tossPayments.widgets({
        customerKey,
      })
      // 비회원 결제
      // const widgets = tossPayments.widgets({ customerKey: ANONYMOUS });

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
          className="w-full rounded-2xl bg-toss-secondary py-4 text-white btn1"
          disabled={!ready}
          onClick={async () => {
            try {
              // ------ '결제하기' 버튼 누르면 결제창 띄우기 ------
              // 결제를 요청하기 전에 orderId, amount를 서버에 저장하세요.
              // 결제 과정에서 악의적으로 결제 금액이 바뀌는 것을 확인하는 용도입니다.
              await widgets?.requestPayment({
                orderId: data.order_number,
                orderName: data.document_description,
                successUrl:
                  window.location.origin +
                  `${lastPath}/${encodeURIComponent(data.receiver_name)}/${data.id}/success`,
                failUrl:
                  window.location.origin +
                  `${lastPath}/${encodeURIComponent(data.receiver_name)}/${data.id}/fail`,
                customerEmail: orderData?.data.user_info.email ?? '',
                customerName: orderData?.data.user_info.name ?? '',
                customerMobilePhone: String(
                  orderData?.data.user_info.phone_number
                ),
              })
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
