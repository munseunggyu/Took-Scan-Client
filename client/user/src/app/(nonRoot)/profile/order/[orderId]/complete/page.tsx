'use client'
import { useOrderDetail } from '@/api'
import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import {
  CompleteAddress,
  CompleteOrderInfo,
  CompleteOrderStepSection,
} from './_components'

export default function OrderComplete() {
  const params = useParams()
  const orderId = params.orderId as string
  const { data } = useOrderDetail(orderId)

  if (!data) {
    return null
  }

  const order = data.data
  return (
    <div className="px-6 pb-8">
      <div className="space-y-5 py-8">
        <h2 className="title2">
          주문완료!
          <br />
          이제 책만 보내면 PDF로 받아요
        </h2>
        <CompleteOrderStepSection orderId={orderId} />
      </div>
      <CompleteOrderInfo order={order} />
      <CompleteAddress order={order} />
      <div
        className="gap-rounded-[4px] my-2 flex p-2"
        style={{
          background:
            'linear-gradient(90deg, rgba(53, 80, 255, 0.10) 0%, rgba(85, 146, 252, 0.10) 100%)',
        }}
      >
        <p className="caption1 text-[#3550FF]">
          <span className="btn2">{order?.delivery_expiration_date}</span> 까지
          책이 도착하지 않으면 자동으로 주문이 취소되니 잊지말고 꼭 보내주세요!
        </p>
      </div>
      <p className="caption1 text-text-alternative mb-8 px-1 py-0.5">
        *툭스캔 사무실에 책이 도착하기 전까지 주문을 수정할 수 있어요.
      </p>
      <Link href="/introduce/precautions?tab=delivery">
        <Image
          src="/images/complete-order-banner.png"
          alt="스캔완료"
          width={327}
          height={110}
          className="w-full"
        />
      </Link>
    </div>
  )
}
