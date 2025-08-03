'use client'

import { useParams, useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { TossPaymentResult } from '../../../profile/order/[orderId]/_components/TossPaymentResult.tsx'

export default function GuestCheckoutPage() {
  const { orderId } = useParams()
  const router = useRouter()
  const searchParams = useSearchParams()

  const orderNumber = searchParams.get('order-number')
  const paymentTotal = Number(searchParams.get('payment-total'))
  const orderName = searchParams.get('order-name')
  const email = searchParams.get('email')
  const phoneNumber = searchParams.get('phone-number')
  const userName = searchParams.get('user-name')

  useEffect(() => {
    if (
      !orderNumber ||
      !paymentTotal ||
      !orderName ||
      !email ||
      !phoneNumber ||
      !userName
    ) {
      router.replace('/')
    }
  }, [
    email,
    orderName,
    orderNumber,
    paymentTotal,
    phoneNumber,
    userName,
    router,
  ])

  return (
    <TossPaymentResult
      orderId={orderId as string}
      orderName={orderName}
      orderNumber={orderNumber}
      paymentTotal={paymentTotal}
      customerEmail={email}
      customerName={userName}
      customerMobilePhone={phoneNumber}
    />
  )
}
