'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { TossPaymentResult } from './_components/TossPaymentResult.tsx'

export default function PaymentResultPage() {
  // const { orderNumber } = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()

  const orderId = searchParams.get('order-id')
  const orderName = searchParams.get('order-name')
  const orderNumber = searchParams.get('order-number')
  const paymentTotal = Number(searchParams.get('payment-total'))
  const customerEmail = searchParams.get('email')
  const customerName = searchParams.get('user-name')
  const customerMobilePhone = searchParams.get('phone-number')

  useEffect(() => {
    if (
      !orderId ||
      !orderName ||
      !orderNumber ||
      !paymentTotal ||
      !customerEmail ||
      !customerName ||
      !customerMobilePhone
    ) {
      router.replace('/')
    }
  }, [
    orderId,
    orderName,
    orderNumber,
    paymentTotal,
    customerEmail,
    customerName,
    customerMobilePhone,
    router,
  ])

  return (
    <TossPaymentResult
      orderId={orderId}
      orderName={orderName}
      orderNumber={orderNumber}
      paymentTotal={paymentTotal}
      customerEmail={customerEmail}
      customerName={customerName}
      customerMobilePhone={customerMobilePhone}
    />
  )
}
