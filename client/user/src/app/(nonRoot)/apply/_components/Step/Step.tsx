'use client'

import clsx from 'clsx'
import { ShoppingInfo } from '..'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'
import ScanInfo from './ScanInfo'
import TermsAgreement from './TermsAgreement'
const StepSheet = () => {
  const { step } = useApplyFunnelStore()

  return (
    <div
      className={clsx(
        'mx-auto flex w-full max-w-[60rem] flex-col gap-12 rounded-xl',
        step === 'Step2' ? 'bg-blue-secondary' : 'bg-white'
      )}
    >
      {step === 'Step1' && <ScanInfo />}
      {step === 'Step2' && <ShoppingInfo />}
      {/* {step === 'Step2' && <ShippingInfo />} */}
      {step === 'Step3' && <TermsAgreement />}
    </div>
  )
}
export default StepSheet
