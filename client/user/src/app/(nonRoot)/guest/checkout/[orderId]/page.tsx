'use client'

import { CheckoutPage } from '@/components/index'
import { useModal } from '@tookscan/hooks'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'

export default function GuestCheckoutPage() {
  const { orderId } = useParams()
  const router = useRouter()
  const searchParams = useSearchParams()
  const { openModal } = useModal()

  const orderNumber = searchParams.get('order-number')
  const paymentTotal = Number(searchParams.get('payment-total'))
  const orderName = searchParams.get('order-name')
  const email = searchParams.get('email')
  const phoneNumber = searchParams.get('phone-number')
  const userName = searchParams.get('user-name')
  const customerKey = searchParams.get('customer-key')

  useEffect(() => {
    if (
      !orderNumber ||
      !paymentTotal ||
      !orderName ||
      !email ||
      !phoneNumber ||
      !userName ||
      !customerKey
    ) {
      router.replace('/')
      return
    }

    openModal(
      <CheckoutPage
        orderId={orderId as string}
        orderName={orderName}
        orderNumber={orderNumber}
        paymentTotal={paymentTotal}
        customerEmail={email}
        customerName={userName}
        customerMobilePhone={phoneNumber}
        customerKey={customerKey}
      />
    )
  }, [
    customerKey,
    email,
    openModal,
    orderId,
    orderName,
    orderNumber,
    paymentTotal,
    phoneNumber,
    router,
    userName,
  ])

  return null
}
