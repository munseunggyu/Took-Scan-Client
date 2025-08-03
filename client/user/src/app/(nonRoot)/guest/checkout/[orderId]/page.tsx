'use client'

import { useOrderDetail } from '@/api'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { TossPaymentResult } from '../../../profile/order/[orderId]/_components/TossPaymentResult.tsx'

export default function GuestCheckoutPage() {
  const { orderId } = useParams()
  const { data } = useOrderDetail(orderId as string)
  const router = useRouter()
  const searchParams = useSearchParams()

  const orderNumber = Number(searchParams.get('order-number'))
  const orderAmount = Number(searchParams.get('amount'))

  useEffect(() => {
    if (!orderNumber && !orderAmount) {
      router.replace('/')
    }
  }, [orderAmount, orderNumber, router])

  if (!data) {
    return
  }

  const order = data.data

  return <TossPaymentResult order={order} />
}
