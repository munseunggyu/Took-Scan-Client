'use client'

import { JoinForm } from '@/app/(nonRoot)/auth/join/_components'
import StepSection from '@/components/StepSection'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const JoinPage = () => {
  const router = useRouter()
  const [step, setStep] = useState<number>(1)

  const stepDetails: Record<typeof step, { title: string }> = {
    '1': {
      title: '회원가입을 위해\n정보를 입력해주세요',
    },
    '2': {
      title: '회원가입을 위해\n정보를 입력해주세요',
    },
  }

  const handleStep = (step: number) => {
    setStep(step)
  }

  return (
    <div className="bg-blue-secondary flex w-full flex-col items-center">
      <div className="flex min-h-[calc(100vh-80px)] w-full max-w-3xl flex-col bg-white px-6 py-8">
        <StepSection
          stepData={stepDetails}
          currentStep={step.toString()}
          handlePrevPage={() => {
            if (step === 1) {
              router.back()
            } else {
              setStep((prev) => prev - 1)
            }
          }}
        />
        <JoinForm step={step} handleStep={handleStep} />
      </div>
    </div>
  )
}

export default JoinPage
