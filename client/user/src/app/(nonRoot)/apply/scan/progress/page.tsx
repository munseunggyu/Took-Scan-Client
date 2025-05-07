'use client'

import { getGuestOrder, getOrderDetail } from '@/api'
import scanLoadingImage from '@/assets/images/scanLoading.svg'
import { Error } from '@/components'
import { useQuery } from '@tanstack/react-query'
import { Button } from '@tookscan/components'
import { useAuth } from '@tookscan/hooks'
import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

const ScanLoadingPage = () => {
  const { isLogin } = useAuth()
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get('order') || ''
  const name = searchParams.get('name') || ''
  const orderId = searchParams.get('id') || ''

  const { data, isLoading } = useQuery({
    queryKey: isLogin ? ['order', orderId] : ['guestOrder', name, orderNumber],
    queryFn: () =>
      isLogin ? getOrderDetail(orderId) : getGuestOrder(name, orderNumber),
    enabled: isLogin !== null,
  })

  if (isLoading) return <p></p>
  if (!isLoading && data?.data.order_status !== 'SCAN_IN_PROGRESS')
    return <Error title="잘못된 접근입니다." />

  return (
    <div className="flex w-full flex-col items-center justify-center p-8">
      <h2 className="text-blue-primary title2 font-bold">
        스캔이 시작되었어요!
      </h2>
      <p className="btn1 mb-[2rem] mt-2 text-gray-500">
        스캔 작업이 완료되면 알려드릴게요 :)
      </p>
      <div className="w-full max-w-[55rem] rounded-lg bg-white p-8 text-center shadow-md">
        <div className="mt-6 flex flex-col items-center">
          <Image
            src={scanLoadingImage}
            alt="스캔 중"
            width={280}
            height={260}
          />

          <p className="text-blue-primary btn1 mt-4">스캔 중이에요.</p>
          <div className="flex h-[100px] w-[100px] items-center justify-center">
            <div className="loading"></div>
          </div>
        </div>

        <p className="caption1 mt-4 text-gray-400">
          *후처리 및 보정 작업으로 인해 영업일 기준 1~3일 소요될 수 있습니다.
          <br />
          <br />
          *작업이 완료되면 카카오톡으로 알림을 보내드립니다.
        </p>
      </div>
      <div className="mt-8 flex w-full max-w-[30rem] flex-col items-center space-y-4">
        {isLogin && (
          <Link href="/profile" className="w-full">
            <Button className="w-full" variant="primary" size="md">
              마이페이지
            </Button>
          </Link>
        )}
        <Link href="/" className="w-full">
          <Button className="w-full" variant="tertiary" size="md">
            홈으로
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default ScanLoadingPage
