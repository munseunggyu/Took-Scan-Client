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

  // 총 문서 수
  const totalDocuments = documents.length

  // 총 가격
  const totalPrice = documents.reduce(
    (sum, doc) => sum + doc.document_price + doc.recovery_price + doc.ocr_price,
    0
  )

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
      <div className="flex items-center justify-end">
        <span className="body1 text-text-alternative mr-1">{`(${totalDocuments}권)`}</span>
        <span className="h2 mr-3">
          총{' '}
          <span className="h2 text-blue-primary">
            {totalPrice.toLocaleString()}
          </span>
          <span className="h2 text-text-normal">원</span>
        </span>
      </div>
    </div>
  )
}
