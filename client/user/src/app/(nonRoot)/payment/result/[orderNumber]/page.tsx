'use client'

import { useOrderDetailByNumber } from '@/api'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { TossPaymentResult } from '../_components/TossPaymentResult.tsx'

export default function PaymentResultPage() {
  const { orderNumber } = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()

  const orderId = searchParams.get('order-id')

  const { data, isPending, isError } = useOrderDetailByNumber(
    orderNumber as string
  )

  useEffect(() => {
    if (isPending) return

    if (isError || !data) {
      router.replace('/')
      return
    }
  }, [data, isError, isPending, router])

  if (!data) {
    return null
  }

  return (
    <TossPaymentResult
      orderId={orderId}
      orderName={data.data.order_name}
      orderNumber={orderNumber as string}
      paymentTotal={data.data.amount}
      customerEmail={data.data.email}
      customerName={data.data.user_name}
      customerMobilePhone={data.data.phone_number}
    />
  )
}
