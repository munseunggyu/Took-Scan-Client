'use client'

import clsx from 'clsx'
import { useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'
import ShippingInfo from '../ShippingInfo/ShippingInfo'
import ScanInfo from './ScanInfo'
import TermsAgreement from './TermsAgreement'

const StepSheet = () => {
  const { step, changeStep } = useApplyFunnelStore()
  // shallow routing으로 stpe 처리
  const query = useSearchParams()
  const stepQuery = query.get('step') || 'Step1_1'

  useEffect(() => {
    if (stepQuery) {
      changeStep(stepQuery as 'Step1_1' | 'Step1_2' | 'Step2_1')
    }
  }, [changeStep, stepQuery])
  return (
    <div
      className={clsx(
        'mx-auto flex w-full max-w-[60rem] flex-col gap-12 rounded-3xl bg-white p-6 md:p-12'
      )}
    >
      {step === 'Step1_1' && <ScanInfo />}
      {step === 'Step1_2' && <ShippingInfo />}
      {step === 'Step2_1' && <TermsAgreement />}
    </div>
  )
}
export default StepSheet
