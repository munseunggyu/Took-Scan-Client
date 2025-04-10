import { useApplyFunnel } from '@/app/(nonRoot)/apply/_contexts/ApplyFunnelProvider'
import clsx from 'clsx'
import ScanInfo from './ScanInfo'
import ShippingInfo from '../ShippingInfo/ShippingInfo'
import TermsAgreement from './TermsAgreement'

const StepSheet = () => {
  const Funnel = useApplyFunnel()

  return (
    <div
      className={clsx(
        'mx-auto flex w-full max-w-[60rem] flex-col gap-12 rounded-3xl bg-white p-6 md:p-12'
      )}
    >
      {Funnel && (
        <>
          {Funnel.step === 'Step1' && <ScanInfo />}
          {Funnel.step === 'Step2' && <ShippingInfo />}
          {Funnel.step === 'Step3' && <TermsAgreement />}
        </>
      )}
    </div>
  )
}

export default StepSheet
