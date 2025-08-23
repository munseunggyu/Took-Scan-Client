import {
  CtaSection,
  FeatureSection,
  PricingSection,
  ReviewSection,
} from './_components'
import Link from 'next/link'

const IntroducePage = () => {
  return (
    <>
      <div className="w-full">
        <FeatureSection />
      </div>

      <div className="w-full">
        <PricingSection />
      </div>

      <div className="w-full">
        <ReviewSection />
      </div>

      <div className="w-full">
        <CtaSection />
      </div>
    </>
  )
}

export default IntroducePage
