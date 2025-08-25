'use client'
import type { GetOrderStatusCount } from '@/api'
import { OrderStatusCount } from '@/components/Order/list'

interface Props {
  statusCount: GetOrderStatusCount
}

export const OrderListHeader = ({ statusCount }: Props) => {
  return (
    <div className="bg-white px-6 pb-4 pt-8 lg:p-10 lg:pb-8">
      <h1 className="title2 mb-8">주문 목록</h1>
      <div className="mt-2 p-2.5">
        <OrderStatusCount statusCount={statusCount} />
      </div>
    </div>
  )
}
