'use client'

import { JoinForm } from '@/app/(nonRoot)/auth/join/_components'
import SetpSection from '@/components/SetpSection'
import { useRouter } from 'next/navigation'
import { useJoinContext } from './_context/JoinContext'
const JoinPage = () => {
  const router = useRouter()
  const stepDetails = {
    '1': {
      title: '회원가입을 위해\n정보를 입력해주세요',
    },
    '2': {
      title: '회원가입을 위해\n정보를 입력해주세요',
    },
  }

  const { step, setStep } = useJoinContext()

  return (
    <div className="flex w-full flex-col items-center bg-blue-secondary px-4 py-8">
      <SetpSection
        title={'회원가입'}
        stepData={stepDetails}
        currentStep={step.toString()}
        handlePrevPage={() => {
          if (step === 1) {
            router.back()
          } else {
            setStep(step - 1)
          }
        }}
      />
      <JoinForm />
    </div>
  )
}

export default JoinPage
