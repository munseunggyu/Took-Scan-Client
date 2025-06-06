'use client'

import {
  BottomActionBar,
  Button,
  OnedayCard,
  PricingSection,
  ShoppingCard,
} from '@tookscan/components'
import { finalCost, formatWon } from '@tookscan/utils'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'
import { CouponSection } from './sections/CouponSection'
import { useEstimatedOrderPrice } from '@/api/order/queries'

const ShoppingInfo = ({ goToNextStep }: { goToNextStep: () => void }) => {
  const {
    context,
    onedayScan,
    setOnedayScan,
    toggleBookChecked,
    toggleAllBookChecked,
  } = useApplyFunnelStore()

  // 체크된 책만 사용
  const checkedBooks = context.books.filter((book) => book.isChecked)

  // API로 가격 계산
  const { data: response } = useEstimatedOrderPrice({
    documents: checkedBooks.map((book) => ({
      name: book.name,
      page_count: book.pages || 0,
      recovery_option: book.restoreOption || 'DISCARD',
    })),
    is_one_day_scan: onedayScan,
    coupon_id: context.couponInfo?.id,
  })

  const paymentTotal = response?.data?.payment_total ?? 0

  return (
    <div>
      <div className="flex flex-col gap-2 px-4">
        <ShoppingCard
          toggleBookChecked={toggleBookChecked}
          toggleAllBookChecked={toggleAllBookChecked}
          allBooks={context.books}
          checkedBooks={checkedBooks}
        />
        <OnedayCard onedayScan={onedayScan} setOnedayScan={setOnedayScan} />
        <CouponSection />
      </div>
      <PricingSection
        onedayScan={onedayScan}
        books={checkedBooks}
        couponInfo={context.couponInfo}
      />
      <BottomActionBar>
        <Button
          size="md"
          variant="primary"
          className="h2 w-full rounded-none"
          onClick={goToNextStep}
          disabled={!paymentTotal}
        >
          {paymentTotal.toLocaleString()}원 주문하기
        </Button>
      </BottomActionBar>
    </div>
  )
}

export default ShoppingInfo
