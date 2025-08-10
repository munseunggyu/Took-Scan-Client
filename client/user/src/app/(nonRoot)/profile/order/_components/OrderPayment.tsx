'use client'

import { TrackingTooltip } from '@/components'
import type { OrderDetail } from '@/types'
import { useState } from 'react'

interface OrderPaymentProps {
  order: OrderDetail
}

export function OrderPayment({ order }: OrderPaymentProps) {
  const [tooltip, setTooltip] = useState(false)
  const totalPrice = order.documents.reduce(
    (sum, doc) => sum + doc.document_price,
    0
  )

  return (
    <div className="space-y-3 divide-y">
      <h3 className="h3 text-text-normal">최종 금액</h3>

      <div className="pt-3">
        <div className="mb-[6px] flex items-center justify-between">
          <span className="body2 text-text-alternative">상품 금액</span>
          <span className="body2 text-text-alternative">
            +{totalPrice.toLocaleString()}원
          </span>
        </div>

        <div className="mb-[6px] flex items-center justify-between">
          <span className="body2 text-text-alternative">재단비</span>
          <span className="body2 text-text-alternative">
            +{order.cutting_price.toLocaleString()}원
          </span>
        </div>

        {order.is_one_day_scan && (
          <div className="mb-[6px] flex items-center justify-between">
            <span className="body2 text-text-alternative">원데이 스캔</span>
            <span className="body2 text-text-alternative">
              +{order.one_day_scan_price.toLocaleString()}원
            </span>
          </div>
        )}

        <div className="mb-[6px] flex items-center justify-between">
          <span className="body2 text-text-alternative">쿠폰 할인</span>
          <span className="body2 text-error">
            -{(order.coupon_price || 0).toLocaleString()}원
          </span>
        </div>
      </div>
      <div>
        <div className="mb-[4px] mt-2 flex items-center justify-between">
          <div className="relative flex items-center">
            <TrackingTooltip tooltip={tooltip} setTooltip={setTooltip} />
          </div>
          <span className="body2 text-text-alternative">
            +{order.delivery_price.toLocaleString()}원
          </span>
        </div>
        <div className="flex items-center justify-between pt-3">
          <span className="h2 text-black">
            {order.payment_date ? '결제 금액' : '결제 예상 금액'}
          </span>
          <div>
            <span className="h2 text-blue-primary">
              {order.payment_total.toLocaleString()}
            </span>
            <span className="h2 text-black">원</span>
          </div>
        </div>
      </div>
    </div>
  )
}
