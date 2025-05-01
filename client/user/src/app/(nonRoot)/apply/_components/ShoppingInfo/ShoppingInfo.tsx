'use client'

import { BottomActionBar, Button } from '@tookscan/components'
import { formatWon } from '@tookscan/utils'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'
import { finalCost } from '../../_utils/calculateBookPrice'
import { CouponSection } from './sections/CouponSection'
import OnedayCard from './sections/OnedayCard'
import PricingSection from './sections/PricingSection'
import ShoppingCard from './sections/ShoppingCard'

interface ShoppingInfoProps {
  nextStep: () => void
}

const ShoppingInfo = ({ nextStep }: ShoppingInfoProps) => {
  const { context, onedayScan } = useApplyFunnelStore()

  return (
    <div>
      <div className="flex flex-col gap-2 px-4">
        <ShoppingCard />
        <OnedayCard />
        <CouponSection />
      </div>
      <PricingSection />

      <BottomActionBar>
        <Button size="md" className="w-full font-semibold" onClick={nextStep}>
          {formatWon(finalCost(context.books, context.couponInfo, onedayScan))}{' '}
          주문하기
        </Button>
      </BottomActionBar>
    </div>
  )
}

export default ShoppingInfo
