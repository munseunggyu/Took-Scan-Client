'use client'

import type { PaymentInfo } from '@/api/orders'
import { Icon } from '@tookscan/components'
import { useScanPrice } from '@tookscan/hooks/useScanPrice'
import { formatWon } from '@tookscan/utils'
import clsx from 'clsx'
import { useEffect, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import type { OrderFormData } from '../_components'

interface OrderPriceInfoProps {
  paymentInfo?: PaymentInfo
  isOrderChangeableStatus: boolean
  type?: 'original' | 'detail'
  isShowDocumentTooltip?: boolean
}
export const OrderPriceInfo = ({
  paymentInfo,
  isOrderChangeableStatus,
  type = 'detail',
  isShowDocumentTooltip,
}: OrderPriceInfoProps) => {
  const [isCustomDeliveryPrice, setIsCustomDeliveryPrice] = useState(false)

  const { watch, setValue } = useFormContext<OrderFormData>()
  const { debouncedTotalEstimatePrice, totalPriceData, setTotalPriceData } =
    useScanPrice()

  const documents = watch('documents')
  const isOneDayScan = watch('payment_info.is_one_day_scan')
  const deliveryPrice = watch('payment_info.delivery_price')

  // 기본 배송비 옵션에 현재 값이 없으면 custom으로 설정
  useEffect(() => {
    const standardPrices = [3000, 4000, 5000]
    if (deliveryPrice && !standardPrices.includes(deliveryPrice)) {
      setIsCustomDeliveryPrice(true)
    }
  }, [deliveryPrice])

  useEffect(() => {
    if (!isOrderChangeableStatus) return
    const allDiscard = documents.every(
      (doc) => doc.recovery_option === 'DISCARD'
    )

    debouncedTotalEstimatePrice({
      documents: documents.map((doc) => ({
        name: doc.name,
        page_count: doc.page_count,
        recovery_option: doc.recovery_option,
        is_ocr_enabled: doc.is_ocr_enabled,
        is_checked: true,
        recovery_option_price: doc.recovery_option_price,
      })),
      is_one_day_scan: isOneDayScan || (isOneDayScan as unknown) === 'true',
      delivery_price: allDiscard
        ? 0
        : deliveryPrice === 0 && !paymentInfo?.coupon_name
          ? 3000
          : deliveryPrice,
      coupon_id: paymentInfo?.coupon_id,
    })
    if (allDiscard) {
      setIsCustomDeliveryPrice(false)
      setValue('payment_info.delivery_price', 0)
    } else {
      if (
        !isCustomDeliveryPrice &&
        deliveryPrice === 0 &&
        !paymentInfo?.coupon_name
      ) {
        setIsCustomDeliveryPrice(true)
        setValue('payment_info.delivery_price', 3000)
        return
      }
    }
  }, [
    JSON.stringify(documents),
    isOneDayScan,
    deliveryPrice,
    isOrderChangeableStatus,
    debouncedTotalEstimatePrice,
  ])

  useEffect(() => {
    if (!isOrderChangeableStatus) {
      setTotalPriceData(null)
    }
  }, [isOrderChangeableStatus, setTotalPriceData])

  const handleDeliveryPriceChange = (value: string) => {
    if (value === 'custom') {
      setIsCustomDeliveryPrice(true)
      // 현재 값을 유지하거나 기본값 설정
    } else {
      setIsCustomDeliveryPrice(false)
      setValue('payment_info.delivery_price', Number(value))
    }
  }

  const handleCustomPriceChange = (value: number) => {
    setValue('payment_info.delivery_price', value)
  }

  return (
    <div className="py-6">
      <h3 className="h3 pb-5">{type === 'detail' && '4. '}주문서 정보</h3>
      <div className="flex bg-[#DBE9FFCC]/80">
        {col.map((item, idx) => (
          <div
            key={item.label}
            className={clsx(
              'text-text-alternative border-blue-primary/30 flex-1 border-y border-r py-3 text-center',
              idx === col.length - 1 && 'border-r-0'
            )}
          >
            {item.label}
          </div>
        ))}
      </div>
      {/* 마지막 div는 border-r 없음 */}
      <div className="flex w-full border-b [&>div]:border-r">
        <div className="flex-1 py-3 text-center">
          {formatWon(paymentInfo?.documents_price ?? 0, false)}
        </div>
        <div className="flex-1 py-3 text-center">
          {formatWon(
            totalPriceData?.cutting_price ?? paymentInfo?.cutting_price ?? 0,
            false
          )}
        </div>
        <div className="flex flex-1 text-center">
          <span className="flex-1 border-r py-3">
            {isOrderChangeableStatus ? (
              <select
                value={
                  watch('payment_info.is_one_day_scan') === true ||
                  (watch('payment_info.is_one_day_scan') as unknown) === 'true'
                    ? 'true'
                    : 'false'
                }
                onChange={(e) => {
                  setValue(
                    'payment_info.is_one_day_scan',
                    e.target.value as unknown as boolean
                  )
                }}
              >
                <option value="true">사용</option>
                <option value="false">미사용</option>
              </select>
            ) : paymentInfo?.is_one_day_scan ? (
              '사용'
            ) : (
              '미사용'
            )}
          </span>
          <span className="flex-1 py-3">
            {formatWon(
              totalPriceData?.one_day_scan_price ??
                paymentInfo?.one_day_scan_price ??
                0,
              false
            )}
          </span>
        </div>
        <div className="flex flex-1 justify-center py-3 text-center">
          {isOrderChangeableStatus ? (
            <div className="flex w-[150px] flex-col justify-center gap-1">
              {isCustomDeliveryPrice || deliveryPrice === 0 ? (
                <div className="flex items-center justify-center gap-1">
                  <input
                    type="number"
                    value={deliveryPrice}
                    onChange={(e) =>
                      handleCustomPriceChange(Number(e.target.value))
                    }
                    className="w-[120px] border text-center"
                    placeholder="배송비 입력"
                  />
                  <select
                    value={
                      [3000, 4000, 5000].includes(deliveryPrice)
                        ? deliveryPrice
                        : 'custom'
                    }
                    className="w-5"
                    onChange={(e) => handleDeliveryPriceChange(e.target.value)}
                  >
                    <option value="3000">3,000원</option>
                    <option value="4000">4,000원</option>
                    <option value="5000">5,000원</option>
                    <option value="custom">직접입력</option>
                  </select>
                </div>
              ) : (
                <select
                  value={
                    [3000, 4000, 5000].includes(deliveryPrice)
                      ? deliveryPrice
                      : 'custom'
                  }
                  className="mx-auto w-[80px]"
                  onChange={(e) => handleDeliveryPriceChange(e.target.value)}
                >
                  <option value="3000">3,000원</option>
                  <option value="4000">4,000원</option>
                  <option value="5000">5,000원</option>
                  <option value="custom">직접입력</option>
                </select>
              )}
            </div>
          ) : (
            formatWon(
              totalPriceData?.delivery_price ??
                paymentInfo?.delivery_price ??
                0,
              false
            )
          )}
        </div>
        <div className="flex flex-1 text-center">
          <span className="flex-1 border-r py-3">
            {paymentInfo?.coupon_name ?? '-'}
          </span>
          <span className="flex-1 py-3">
            {formatWon(
              totalPriceData?.coupon_price ?? paymentInfo?.coupon_discount ?? 0,
              false
            )}
          </span>
        </div>
        <div className="flex-1 border-r-0 py-3 text-center">
          {formatWon(
            totalPriceData?.payment_total ?? paymentInfo?.total_price ?? 0,
            false
          )}
        </div>
      </div>
      {type !== 'original' && isShowDocumentTooltip && (
        <p className="caption1 mt-2 flex items-center gap-1 text-[#909090]">
          <Icon id="infoCircle" className="text-black-400 h-[14px] w-[14px]" />{' '}
          주문자가 작성한 예상 금액이며, 업체 도착 후 최종 확정 금액으로
          업데이트 필요합니다.
        </p>
      )}
    </div>
  )
}

const col = [
  {
    label: '전체 상품 금액',
  },
  {
    label: '재단비',
  },
  {
    label: '원데이 스캔',
  },
  {
    label: '배송비',
  },
  {
    label: '쿠폰 할인',
  },
  {
    label: '최종금액',
  },
]
