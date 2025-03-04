'use client'

import { getGuestOrder } from '@/api'
import { Error, OrderInfo } from '@/components'
import { useQuery } from '@tanstack/react-query'
import { Button, Icon } from '@tookscan/components'
import { useAuth } from '@tookscan/hooks'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'

const Success = () => {
  const searchParams = useSearchParams()
  const order = searchParams.get('order') || ''
  const name = searchParams.get('name') || ''
  const router = useRouter()
  const { isLogin } = useAuth()
  const { data, isLoading } = useQuery({
    queryKey: ['apply success', name, order],
    queryFn: () => getGuestOrder(name, order),
  })

  if (!order || !name || (!isLoading && !data?.success && data?.error)) {
    return <Error title="잘못된 접근입니다." />
  }

  return (
    <div className="flex w-[36rem] flex-col items-center gap-12">
      <div className="flex flex-col items-center">
        <Icon
          id="blueLogo"
          className="text-blue-primary"
          width={160}
          height={66}
        />
        <h1 className="mt-8 text-2xl font-bold text-blue-primary">
          신청이 완료되었습니다!
        </h1>
        <div className="mt-4 flex flex-col items-center text-lg font-semibold text-black">
          툭스캔을 이용해 주셔서 감사합니다. <br />
          <div>
            신청 내역은{' '}
            <Link
              href={isLogin ? '/profile' : '/guest/order'}
              className="text-blue-primary"
            >
              {isLogin ? '마이페이지' : '비회원 주문 조회'}
            </Link>
            에서 볼 수 있어요!
          </div>
        </div>
      </div>
      <div className="flex w-full flex-col gap-8 rounded-3xl bg-white p-12">
        <OrderInfo name={name} orderId={order} />
      </div>
      <div className="flex w-full flex-col gap-3">
        <Button
          className="flex w-full"
          variant="primary"
          size="lg"
          onClick={() => router.push(isLogin ? '/profile' : '/guest/order')}
        >
          {isLogin ? '마이페이지' : '비회원 주문 조회'}
        </Button>
        <Link href="/">
          <Button className="flex w-full" variant="tertiary" size="lg">
            홈으로
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default Success
