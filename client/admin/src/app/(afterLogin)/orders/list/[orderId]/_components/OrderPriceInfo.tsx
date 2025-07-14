import type { PaymentInfo } from '@/api/orders'
import { Icon } from '@tookscan/components'
import { formatWon } from '@tookscan/utils'
import clsx from 'clsx'

interface OrderPriceInfoProps {
  paymentInfo?: PaymentInfo
}
export const OrderPriceInfo = ({ paymentInfo }: OrderPriceInfoProps) => {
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

  return (
    <div className="py-6">
      <h3 className="h3 pb-5">4. 주문서 정보</h3>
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
          {formatWon(paymentInfo?.default_price ?? 0, false)}
        </div>
        <div className="flex flex-1 text-center">
          <span className="flex-1 border-r py-3">
            {paymentInfo?.is_one_day_scan ? '사용' : '미사용'}
          </span>
          <span className="flex-1 py-3">
            {formatWon(paymentInfo?.one_day_scan_price ?? 0, false)}
          </span>
        </div>
        <div className="flex-1 py-3 text-center">
          {formatWon(paymentInfo?.delivery_price ?? 0, false)}
        </div>
        <div className="flex-1 py-3 text-center">
          {formatWon(paymentInfo?.coupon_discount ?? 0, false)}
        </div>
        <div className="flex-1 border-r-0 py-3 text-center">
          {formatWon(paymentInfo?.total_price ?? 0, false)}
        </div>
      </div>
      <p className="caption1 mt-2 flex items-center gap-1 text-[#909090]">
        <Icon id="infoCircle" className="text-black-400 h-[14px] w-[14px]" />{' '}
        주문자가 작성한 예상 금액이며, 업체 도착 후 최종 확정 금액으로 업데이트
        필요합니다.
      </p>
    </div>
  )
}
