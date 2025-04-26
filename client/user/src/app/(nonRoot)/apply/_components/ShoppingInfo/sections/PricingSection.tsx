import { Divider } from '@tookscan/components/ui'
import { formatWon } from '@tookscan/utils'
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
        <p className="flex justify-between">
          <span>배송비</span>
          <span>+{formatWon(deliveryCost(context.books))}</span>
        </p>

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
