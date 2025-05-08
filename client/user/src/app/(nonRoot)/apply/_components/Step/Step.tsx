'use client'

import clsx from 'clsx'
import { ShoppingInfo } from '..'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'
import type { ApplyStep } from '../../_types/funnel'
import { ShippingInfo } from '../ShippingInfo/ShippingInfo'
import MaxBookNotice from './MaxBookNotice'
import ScanInfo from './ScanInfo'
interface StepSheetProps {
  step: ApplyStep
  goToNextStep: () => void
}

const StepSheet = ({ step, goToNextStep }: StepSheetProps) => {
  const { context } = useApplyFunnelStore()
  // 추후 PC 기획 완료 시 개발
  const renderStepContent = () => {
    // 작은 화면 뷰 - 3개의 분리된 스텝
    if (step === 'Step1') return <ScanInfo goToNextStep={goToNextStep} />
    if (step === 'Step2') return <ShoppingInfo goToNextStep={goToNextStep} />
    if (step === 'Step3') return <ShippingInfo goToNextStep={goToNextStep} />
    return null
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
