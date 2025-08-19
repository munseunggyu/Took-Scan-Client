'use client'

import { TrackingTooltip } from '@/components/Order'
import type { EstimateOrderTotalPrice } from '@tookscan/api/order'
import { Divider } from '@tookscan/components'
import { formatWon } from '@tookscan/utils'
import { useState } from 'react'

interface Props {
  totalPriceData?: EstimateOrderTotalPrice
  onedayScan: boolean
}

export const PricingSection = ({ totalPriceData, onedayScan }: Props) => {
  const [tooltip, setTooltip] = useState(false)
  const documentsPrice = totalPriceData?.documents_price || 0
  const deliveryPrice = totalPriceData?.delivery_price || 0
  const oneDayScanPrice = totalPriceData?.one_day_scan_price || 0
  const cuttingPrice = totalPriceData?.cutting_price || 0
  const paymentTotal = totalPriceData?.payment_total || 0
  const couponPrice = totalPriceData?.coupon_price || 0

  return (
    <div className="mt-4 flex flex-col gap-3 bg-white px-8">
      <p className="h3 text-text-normal">최종 금액</p>
      <Divider />
      <div className="text-text-alternative body2 flex flex-col gap-2">
        <p className="flex justify-between">
          <span>상품금액</span>
          <span>+{formatWon(documentsPrice)}</span>
        </p>
        <p className="flex justify-between">
          <span>재단비</span>
          <span>+{formatWon(cuttingPrice)}</span>
        </p>
        {onedayScan && (
          <p className="flex justify-between">
            <span>원데이 스캔</span>
            <span>+{formatWon(oneDayScanPrice)}</span>
          </p>
        )}

        <p className="flex justify-between">
          <span>쿠폰 할인</span>
          <span className="text-error">-{formatWon(couponPrice, false)}원</span>
        </p>
      </div>
      <Divider />
      <div className="text-text-alternative body2 flex justify-between">
        <div className="relative">
          <TrackingTooltip tooltip={tooltip} setTooltip={setTooltip} />
        </div>
        <span>+{formatWon(deliveryPrice)}</span>
      </div>
      <p className="h3 flex">
        결제 예상 금액
        <span className="text-blue-primary ml-auto">
          {formatWon(paymentTotal, false)}
        </span>
        원
      </p>
    </div>
  )
}
