import { Divider, Icon, Tooltip } from '@tookscan/components/ui'
import { formatWon } from '@tookscan/utils'
import { useState } from 'react'
import { useApplyFunnelStore } from '../../../_stores/useApplyFunnelStore'
import {
  calculateTotalPrice,
  deliveryCost,
  discountCost,
  finalCost,
  foundationFee,
  onedayScanPrice,
} from '../../../_utils/calculateBookPrice'
const PricingSection = () => {
  const [tooltip, setTooltip] = useState(false)
  const { context, onedayScan } = useApplyFunnelStore()
  return (
    <div className="mt-4 flex flex-col gap-3 bg-white p-8">
      <p className="btn1">최종 예상 금액</p>
      <Divider />
      <div className="flex flex-col gap-2 text-text-alternative body2">
        <p className="flex justify-between">
          <span>상품금액</span>
          <span>
            +{formatWon(calculateTotalPrice({ books: context.books }))}
          </span>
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
              <div className="px-4 py-2 text-text-alternative">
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
                <ul className="mt-1 body2">
                  <li>0~5kg : 3,000원</li>
                  <li>5~10kg : 4,000원</li>
                  <li>10~15kg : 5,000원</li>
                </ul>
              </div>
            </Tooltip>
          </div>
          <span>+{formatWon(deliveryCost(context.books))}</span>
        </div>

        {onedayScan && (
          <p className="flex justify-between">
            <span>원데이 스캔</span>
            <span>+{formatWon(onedayScanPrice(context.books))}</span>
          </p>
        )}
        <p className="flex justify-between">
          <span>재단비</span>
          <span>+{formatWon(foundationFee(context.books))}</span>
        </p>
        <p className="flex justify-between">
          <span>쿠폰 할인</span>
          <span className="text-error">
            -{formatWon(discountCost(context.books, context.couponInfo))}
          </span>
        </p>
      </div>
      <Divider />
      <p className="flex btn1">
        최종 예상 금액
        <span className="ml-auto text-blue-primary">
          {formatWon(
            finalCost(context.books, context.couponInfo, onedayScan),
            false
          )}
        </span>
        원
      </p>
    </div>
  )
}

export default PricingSection
