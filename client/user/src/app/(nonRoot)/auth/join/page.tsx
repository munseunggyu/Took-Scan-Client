'use client'

import { JoinForm } from '@/app/(nonRoot)/auth/join/_components'
import { ProgressHeader } from '@/components'
import clsx from 'clsx'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const JoinPage = () => {
  const router = useRouter()
  const [step, setStep] = useState<number>(1)

  const handleStep = (step: number) => {
    setStep(step)
  }

  const handlePrevPage = () => {
    if (step === 1) {
      router.back()
      return
    }
    setStep((prev) => prev - 1)
  }

  return (
    <div className="flex w-full flex-col">
      <ProgressHeader
        title="회원가입"
        prgressWidth={step === 1 ? '50%' : '100%'}
        handlePrevPage={handlePrevPage}
      />
      <div
        className={clsx('flex w-full max-w-3xl flex-col bg-white px-6 py-8')}
      >
        <div className="title2 pb-6">
          회원가입을 위해
          <br />
          정보를 입력해 주세요
        </div>
        <JoinForm step={step} handleStep={handleStep} />
      </div>
    </div>
  )
}

export default JoinPage
