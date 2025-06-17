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
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="none"
              viewBox="0 0 16 16"
            >
              <g fill="#ADB3BE" clipPath="url(#clip0_11248_33944)">
                <path d="M7.396 2.07a.6.6 0 0 1 0 1.193l-.062.003H2.668A.735.735 0 0 0 1.934 4v9.333a.734.734 0 0 0 .734.733h9.333a.734.734 0 0 0 .733-.733V8.666a.6.6 0 0 1 1.2 0v4.667a1.934 1.934 0 0 1-1.933 1.933H2.668a1.934 1.934 0 0 1-1.934-1.933V4a1.934 1.934 0 0 1 1.934-1.934h4.666z"></path>
                <path
                  fillRule="evenodd"
                  d="M13.534.663a2.015 2.015 0 0 1 1.358 3.28l-.133.148-6.334 6.333a.6.6 0 0 1-.202.133l-.076.025-2.667.666a.6.6 0 0 1-.728-.727l.667-2.666.025-.078a.6.6 0 0 1 .133-.201l6.333-6.334.148-.133c.358-.294.809-.457 1.276-.457zm-.2 1.19a.8.8 0 0 0-.515.184l-.06.054-6.217 6.215-.383 1.535 1.535-.383 6.216-6.216.054-.06a.815.815 0 0 0-.55-1.326z"
                  clipRule="evenodd"
                ></path>
              </g>
              <defs>
                <clipPath id="clip0_11248_33944">
                  <path fill="#fff" d="M0 0h16v16H0z"></path>
                </clipPath>
              </defs>
            </svg>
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
