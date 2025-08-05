'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { TossPaymentResult } from './_components/TossPaymentResult.tsx'

export default function PaymentResultPage() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const orderId = searchParams.get('order-id')
  const orderNumber = searchParams.get('order-number')
  const amount = Number(searchParams.get('amount'))
  const orderName = searchParams.get('order-name')
  const email = searchParams.get('email')
  const phoneNumber = searchParams.get('phone-number')
  const userName = searchParams.get('user-name')

  useEffect(() => {
    if (
      !orderId ||
      !orderNumber ||
      !amount ||
      !orderName ||
      !email ||
      !phoneNumber ||
      !userName
    ) {
      router.replace('/')
      return
    }
  }, [
    amount,
    email,
    orderId,
    orderName,
    orderNumber,
    phoneNumber,
    router,
    userName,
  ])

  return (
    <TossPaymentResult
      orderId={orderId}
      orderName={orderName}
      orderNumber={orderNumber}
      paymentTotal={amount}
      customerEmail={email}
      customerName={userName}
      customerMobilePhone={phoneNumber}
    />
  )
}
