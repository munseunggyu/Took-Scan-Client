'use client'

import { useIsMobile } from '@tookscan/hooks'
import clsx from 'clsx'
import { ShoppingInfo } from '..'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'
import type { ApplyStep } from '../../_types/funnel'
import { ShippingInfo } from '../ShippingInfo/ShippingInfo'
import MaxBookNotice from './MaxBookNotice'
import ScanInfo from './ScanInfo'
import TermsAgreement from './TermsAgreement'
interface StepSheetProps {
  step: ApplyStep
  goToNextStep: () => void
}

const StepSheet = ({ step, goToNextStep }: StepSheetProps) => {
  const { isLargeScreen } = useIsMobile()

  const { context } = useApplyFunnelStore()
  const renderStepContent = () => {
    if (isLargeScreen) {
      // 큰 화면 뷰 - 스텝 1과 2 결합, 그 다음 스텝 3
      if (step === 'Step1') {
        return (
          <div className="grid grid-cols-2 gap-8">
            <div>
              <ScanInfo goToNextStep={goToNextStep} />
            </div>
            <div>
              <ShoppingInfo goToNextStep={goToNextStep} />
            </div>
          </div>
        )
      }
      return <TermsAgreement />
    } else {
      // 작은 화면 뷰 - 3개의 분리된 스텝
      if (step === 'Step1') return <ScanInfo goToNextStep={goToNextStep} />
      if (step === 'Step2') return <ShoppingInfo goToNextStep={goToNextStep} />
      if (step === 'Step3') return <ShippingInfo goToNextStep={goToNextStep} />
      return <TermsAgreement />
    }
  }

  return (
    <div>
      <div
        className={clsx(
          'mx-auto flex w-full max-w-[60rem] flex-col gap-12 rounded-xl',
          step === 'Step2' ? 'bg-blue-secondary' : 'bg-white'
        )}
      >
        {renderStepContent()}
      </div>
      {step === 'Step1' && context.books.length === 20 && <MaxBookNotice />}
    </div>
  )
}
export default StepSheet
