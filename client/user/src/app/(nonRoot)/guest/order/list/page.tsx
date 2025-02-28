'use client'

import { getGuestOrder } from '@/api'
import { OrderInfo } from '@/components'
import { OrderActionButton } from '@/components/Order/OrderActionButton'
import { useQuery } from '@tanstack/react-query'
import { Button } from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'

const OrderDetail = () => {
  const { showToast } = useToast()
  const router = useRouter()
  const searchParams = useSearchParams()
  const name = searchParams.get('name') || ''
  const orderNumber = searchParams.get('order') || ''

  const { data, isLoading } = useQuery({
    queryKey: ['guestOrder', name, orderNumber],
    queryFn: () => getGuestOrder(name, orderNumber),
  })

  if (!isLoading && (!data || (!data.success && data.error))) {
    showToast('잘못된 접근입니다.', 'error', 'warning-2')
    router.push('/guest/order/check')
  }
  return (
    <div className="flex w-full max-w-[36rem] flex-col gap-12">
      {/* 이전으로 링크 */}
      <Link href="/guest/order/check" className="text-blue-primary btn1">
        &lt; 이전으로
      </Link>

      {/* 타이틀 */}
      <div>
        <div className="font-bold text-blue-primary btn1">비회원 주문조회</div>
        <div className="mb-2 mt-2 w-full font-bold leading-tight text-black-800 title2">
          비회원 고객님도 <br />
          간편하게 작업상태를 확인할 수 있어요!
        </div>
      </div>

      {/* 주문 상세 정보 */}
      <div className="flex flex-col gap-12">
        <div className="mt-6 w-full max-w-[40rem] rounded-lg bg-white p-6 shadow-md">
          <OrderInfo name={name} orderId={orderNumber} />
        </div>
        <div className="flex w-full flex-col gap-4">
          {data?.data && <OrderActionButton data={data?.data} guest={true} />}
          <Link href={'/'} passHref>
            <Button variant="tertiary" className="w-full" size="md">
              홈으로
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default OrderDetail
