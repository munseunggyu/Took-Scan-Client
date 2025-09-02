'use client'

import { useUserDetail } from '@/api/auth'
import clsx from 'clsx'
import { FormProvider, useForm } from 'react-hook-form'
import { ShoppingInfo } from '..'
import type { ApplyFormData } from '../../_types/apply'
import type { ApplyStep } from '../../_types/funnel'
import { OrderUserInfo } from '../OrderUserInfo/OrderUserInfo'
import { ScanInfo } from '../ScanInfo'
interface StepSheetProps {
  step: ApplyStep
  goToNextStep: () => void
}

const StepSheet = ({ step, goToNextStep }: StepSheetProps) => {
  useUserDetail()
  // 추후 PC 기획 완료 시 개발
  const renderStepContent = () => {
    // 작은 화면 뷰 - 3개의 분리된 스텝
    if (step === 'Step1') return <ScanInfo goToNextStep={goToNextStep} />
    if (step === 'Step2') return <ShoppingInfo goToNextStep={goToNextStep} />
    if (step === 'Step3') return <OrderUserInfo goToNextStep={goToNextStep} />
    return null
  }
  const methods = useForm<ApplyFormData>({
    mode: 'onChange',
    defaultValues: {
      books: [
        {
          id: new Date().getTime().toString(),
          name: '',
          pages: undefined,
          restoreOption: undefined,
          is_ocr_enabled: false,
          isChecked: true,
          estimated_ocr_price: 0,
        },
      ],
      totalBooks: 0,
      isChangedUserInfo: false,
      is_one_day_scan: false,
      coupon: undefined,
      delivery_info: {
        address: undefined,
        email: '',
        phone_number: '',
        receiver_name: '',
        request: '',
      },
    },
  })

  return (
    <div>
      <FormProvider {...methods}>
        <div className={clsx('mx-auto flex w-full flex-col gap-12 rounded-xl')}>
          {renderStepContent()}
        </div>
      </FormProvider>
    </div>
  )
}
export default StepSheet
