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
  const totalRecoveryPrice = documents.reduce(
    (sum, doc) => sum + doc.recovery_price,
    0
  )

  const onEdit = () => {
    router.push(`/profile/order/${order.id}/edit-items`)
  }

  return (
    <div className="py-2">
      <div className="mb-4 flex items-center gap-2">
        <h3 className="text-text-normal btn1">주문 내역</h3>
        {order.order_status === 'APPLY_COMPLETED' && (
          <button type="button" onClick={onEdit}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="17"
              height="17"
              fill="none"
              viewBox="0 0 17 17"
            >
              <rect
                width="3.952"
                height="9.484"
                x="7.238"
                y="11.746"
                fill="#ADB3BE"
                rx="0.79"
                transform="rotate(-135 7.238 11.746)"
              ></rect>
              <path
                fill="#ADB3BE"
                d="M3.934 12.542a.25.25 0 0 1-.305-.304L4.224 9.9a.25.25 0 0 1 .42-.116l1.742 1.743a.25.25 0 0 1-.115.42z"
              ></path>
            </svg>
          </button>
        )}
      </div>

      <Pagination documents={documents} />
      <div className="flex items-center justify-end">
        <span className="caption1 text-text-alternative mr-1">{`(${totalDocuments}권}`}</span>
        <span className="btn1 mr-3">
          총{' '}
          <span className="btn1 text-black">
            {(order.documents_price + totalRecoveryPrice).toLocaleString()}
          </span>
          <span className="btn1 text-text-normal">원</span>
        </span>
      </div>
    </div>
  )
}
