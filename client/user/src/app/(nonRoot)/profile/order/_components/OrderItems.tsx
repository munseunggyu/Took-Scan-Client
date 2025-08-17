'use client'

import type { OrderDetail } from '@/types'
import { useRouter } from 'next/navigation'
import { Pagination } from './Pagination'

interface OrderItemsProps {
  order: OrderDetail
}

export function OrderItems({ order }: OrderItemsProps) {
  const documents = order.documents
  const router = useRouter()

  const onEdit = () => {
    router.push(`/profile/order/${order.id}/edit-items`)
  }

  return (
    <div className="py-2">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-text-normal h3">주문 내역</h3>
        {order.order_status === 'APPLY_COMPLETED' && (
          <button type="button" onClick={onEdit}>
            <p className="btn1 text-text-alternative underline">수정</p>
          </button>
        )}
      </div>

      <Pagination documents={documents} />
    </div>
  )
}
