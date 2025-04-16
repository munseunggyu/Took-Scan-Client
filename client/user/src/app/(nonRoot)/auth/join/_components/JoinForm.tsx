'use client'

import { AuthConsent, Credentials } from '@/app/(nonRoot)/auth/join/_components'
import { useJoinContext } from '@/app/(nonRoot)/auth/join/_context/JoinContext'
import { useSearchParams } from 'next/navigation'

export const JoinForm = () => {
  const { step } = useJoinContext()
  const searchParams = useSearchParams()
  const isEasyLogin = searchParams.get('provider') === 'easy'
  return (
    <div className="flex w-full max-w-[32rem] flex-col items-center justify-center gap-10 rounded-lg bg-white p-4">
      {/* {!isEasyLogin && <StepIndicator currentStep={step} />} */}
      {step === 1 && <AuthConsent isEasyLogin={isEasyLogin} />}
      {step === 2 && <Credentials />}
    </div>
  )
}
