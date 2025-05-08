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

const ShoppingInfo = ({ goToNextStep }: { goToNextStep: () => void }) => {
  const {
    context,
    onedayScan,
    setOnedayScan,
    toggleBookChecked,
    toggleAllBookChecked,
  } = useApplyFunnelStore()

  return (
    <div>
      <div className="flex flex-col gap-2 px-4">
        <ShoppingCard
          toggleBookChecked={toggleBookChecked}
          toggleAllBookChecked={toggleAllBookChecked}
          allBooks={context.books}
        />
        <OnedayCard onedayScan={onedayScan} setOnedayScan={setOnedayScan} />
        <CouponSection />
      </div>
      <PricingSection
        onedayScan={onedayScan}
        books={context.books}
        couponInfo={context.couponInfo}
      />
      <BottomActionBar>
        <Button
          size="md"
          variant="primary"
          className="h2 w-full rounded-none"
          onClick={goToNextStep}
        >
          {formatWon(
            finalCost(context.books, context.couponInfo, onedayScan),
            false
          )}{' '}
          주문하기
        </Button>
      </BottomActionBar>
    </div>
  )
}

export default ShoppingInfo
