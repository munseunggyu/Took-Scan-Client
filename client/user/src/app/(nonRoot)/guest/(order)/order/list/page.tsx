'use client'

import { OrderInfo } from '@/components'
import Link from 'next/link'

const OrderDetail = () => {
  return (
    <div className="flex min-h-screen flex-col items-center bg-gray-100">
      {/* 이전으로 링크 */}
      <div className="mt-6 w-full max-w-[40rem] text-left">
        <Link href="/guest/order/check" className="text-blue-primary btn1">
          &lt; 이전으로
        </Link>
      </div>

      {/* 타이틀 */}
      <div className="mt-8 w-full max-w-[40rem] text-left">
        <div className="font-bold text-blue-primary btn1">비회원 주문조회</div>
        <div className="mb-2 mt-2 w-full font-bold leading-tight text-black-800 title2">
          비회원 고객님도 <br />
          간편하게 작업상태를 확인할 수 있어요!
        </div>
      </div>

      {/* 상자 */}
      <div className="mx-4 mt-6 w-full max-w-[40rem] rounded-lg bg-white p-6 shadow-md">
        <OrderInfo data={} />
      </div>
    </div>
  )
}

export default OrderDetail
