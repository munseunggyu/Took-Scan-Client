'use client'

import { BottomActionBar, Button } from '@tookscan/components'
import { CouponSection } from './sections/CouponSection'
import OnedayCard from './sections/OnedayCard'
import PricingSection from './sections/PricingSection'
import ShoppingCard from './sections/ShoppingCard'

const ShoppingInfo = () => {
  return (
    <div>
      <div className="flex flex-col gap-2 px-4">
        <ShoppingCard />
        <OnedayCard />
        <CouponSection />
      </div>
      <PricingSection />
      <BottomActionBar>
        <Button size="md" variant="primary" className="w-full rounded-none">
          주문 확인하기
        </Button>
      </BottomActionBar>
    </div>
  )
}

export default ShoppingInfo
