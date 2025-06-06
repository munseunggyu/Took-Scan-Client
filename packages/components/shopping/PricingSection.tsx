'use client'

import { useState } from 'react'
import { Divider, Icon, Tooltip } from '..'
import type { Books } from '../../types'
import type { Coupon } from '../../types/order'
import { useEstimatedOrderPrice } from '../../../client/user/src/api/order/queries'

interface Props {
  onedayScan: boolean
  books: Books[]
  couponInfo?: Coupon
  documentsPrice?: number
  cuttingPrice?: number
  deliveryPrice?: number
  oneDayScanPrice?: number
  paymentTotal?: number
}

export const PricingSection = ({
  onedayScan,
  books,
  couponInfo,
  documentsPrice,
  cuttingPrice,
  deliveryPrice,
  oneDayScanPrice,
  paymentTotal,
}: Props) => {
  const [tooltip, setTooltip] = useState(false)

  const { data: response } = useEstimatedOrderPrice({
    documents: books.map((book) => ({
      name: book.name,
      page_count: book.pages || 0,
      recovery_option: book.restoreOption || 'DISCARD',
    })),
    is_one_day_scan: onedayScan,
    coupon_id: couponInfo?.id,
  })

  return (
    <div className="mt-4 flex flex-col gap-3 bg-white p-8">
      <p className="btn1">최종 예상 금액</p>
      <Divider />
      <div className="text-text-alternative body2 flex flex-col gap-2">
        <p className="flex justify-between">
          <span>상품금액</span>
          <span>+{(documentsPrice ?? 0).toLocaleString()}원</span>
        </p>
        <div className="flex justify-between">
          <div>
            <Tooltip
              isVisible={tooltip}
              setIsVisible={setTooltip}
              isClickable
              tooltipBtn={
                <span className="flex items-center gap-0.5">
                  <span className="relative top-[1px] cursor-pointer">
                    배송비
                  </span>{' '}
                  <Icon id="infoCircle" width={16} height={16} />
                </span>
              }
            >
              <div className="text-text-alternative px-4 py-2">
                <div className="flex items-center gap-1 py-2.5">
                  <Icon
                    id="infoCircle"
                    width={16}
                    height={16}
                    className="relative"
                  />
                  <span className="btn1">
                    택배 무게에 따라 배송비가 측정돼요
                  </span>
                  <button className="ml-auto" onClick={() => setTooltip(false)}>
                    <Icon id="close" width={16} height={16} />
                  </button>
                </div>
                <Divider />
                <ul className="body2 mt-1">
                  <li>0~5kg : 3,000원</li>
                  <li>5~10kg : 4,000원</li>
                  <li>10~15kg : 5,000원</li>
                </ul>
              </div>
            </Tooltip>
          </div>
          <span>+{(deliveryPrice ?? 0).toLocaleString()}원</span>
        </div>

        {onedayScan && (
          <p className="flex justify-between">
            <span>원데이 스캔</span>
            <span>+{(oneDayScanPrice ?? 0).toLocaleString()}원</span>
          </p>
        )}
        <p className="flex justify-between">
          <span>재단비</span>
          <span>+{(cuttingPrice ?? 0).toLocaleString()}원</span>
        </p>
        <p className="flex justify-between">
          <span>쿠폰 할인</span>
          <span className="text-error">-0원</span>
        </p>
      </div>
      <Divider />
      <p className="btn1 flex">
        최종 예상 금액
        <span className="text-blue-primary ml-auto">
          {(paymentTotal ?? 0).toLocaleString()}
        </span>
        원
      </p>
    </div>
  )
}
