'use client'

import { loadTossPayments } from '@/api'
import { useQuery } from '@tanstack/react-query'
import { Button, Icon } from '@tookscan/components'
import { formatWon } from '@tookscan/utils'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

export default function SuccessPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()

  const route = pathname.startsWith('/profile/order')
    ? '/profile/order'
    : pathname.startsWith('/guest/order/check')
      ? '/guest/order/check'
      : '/'

  const requestData = {
    order: searchParams.get('orderId') || '',
    amount: Number(searchParams.get('amount')) || 0,
    paymentKey: searchParams.get('paymentKey') || '',
  }

  const { data, isLoading, isError } = useQuery({
    queryKey: ['Toss Payment', requestData.order],
    queryFn: () => loadTossPayments(requestData),
  })
  if (isLoading) return <div>Loading...</div>
  if (data && data.success === false) {
    router.push(
      `${route}/fail?message=${encodeURIComponent(data.error.message)}`
    )
    return null
  } else if (isError && data) {
    router.push(
      `${route}/fail?message=${encodeURIComponent(data.error.message)}`
    )
    return null
  } else if (isError) {
    console.log('req:', requestData)

    console.log('서버 에러입니다. 관리자에게 문의주세요', data)
    router.push(
      `${route}/fail?message=${encodeURIComponent('서버 에러입니다. 관리자에게 문의주세요')}`
    )
    return null
  }

  return (
    <div className="result wrapper">
      <div className="flex flex-col items-center justify-center gap-4">
        <Icon id="check" className="text-success-dark" width={48} height={48} />
        <h2 className="text-2xl font-bold">결제가 완료되었습니다!</h2>
        <div className="grid w-full gap-2">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">주문 번호</span>
            <span>{searchParams.get('orderId')}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">결제 금액</span>
            <span className="font-medium">
              {formatWon(Number(searchParams.get('amount')))}
            </span>
          </div>
        </div>
      </div>
      <hr className="border-t-1 my-6" />
      <Button
        className="w-full"
        size="md"
        variant="primary"
        onClick={() => router.push(route)}
      >
        확인
      </Button>
    </div>
  )
}
