'use client'

import {
  AuthConsent,
  Credentials,
  StepIndicator,
} from '@/app/(nonRoot)/(auth)/join/_components'
import { useJoinContext } from '@/app/(nonRoot)/(auth)/join/_context/JoinContext'

const Page = () => {
  const { step } = useJoinContext()
  return (
    <div className="flex w-full max-w-[32rem] flex-col items-center gap-12">
      <div className="flex w-full flex-col gap-3 text-left">
        <div className="text-blue-primary btn1">회원가입</div>
        <div className="text-black-800 title2">툭스캔과 함께해요!</div>
      </div>

      <div className="mx-4 flex w-full gap-8 rounded-lg bg-white px-4 py-6 lg:px-12">
        <div className="flex w-full flex-col items-center justify-center py-6">
          <StepIndicator currentStep={step} />
          {step === 1 && <AuthConsent />}
          {step === 2 && <Credentials />}
        </div>
      </div>
    </div>
  )
}

export default Page
