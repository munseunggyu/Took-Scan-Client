'use client'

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
    </div>
  )
}

export default ShoppingInfo
