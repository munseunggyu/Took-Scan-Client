'use client'

import { loadTossPayments } from '@/api'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useToast } from '@tookscan/hooks'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'

export const TossPaymentResult = ({
  orderId,
  orderNumber,
}: {
  orderId: string
  orderNumber: string
}) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const code = searchParams.get('code')
  const message = searchParams.get('message')
  const queryClient = useQueryClient()

  const { showToast } = useToast()

  const requestData = {
    order: orderNumber,
    amount: Number(searchParams.get('amount')) || 0,
    paymentKey: searchParams.get('paymentKey') || '',
  }
  const handleReplace = () => {
    router.replace(`/profile/order/${orderId}`)
  }
  const { data, isError } = useQuery({
    queryKey: ['Toss Payment', requestData.order],
    queryFn: () => loadTossPayments(requestData),
    enabled:
      !!requestData.order && !!requestData.amount && !!requestData.paymentKey,
  })

  useEffect(() => {
    if (isError) {
      showToast('서버 에러입니다. 관리자에게 문의주세요', 'error')
      handleReplace()
      return
    }
    if (code && message) {
      showToast(message, 'info')
      handleReplace()
      return
    }

    if (!data) return
    if (data.success === false) {
      showToast(data.error.message, 'info')
    } else {
      showToast('결제 완료', 'success')
      queryClient.invalidateQueries({
        queryKey: ['order'],
      })
    }

    handleReplace()
  }, [isError, data])

  return null
}
