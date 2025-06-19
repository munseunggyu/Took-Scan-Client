'use client'

import { JoinForm } from '@/app/(nonRoot)/auth/join/_components'
import { Icon } from '@tookscan/components'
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
    <div className="bg-blue-secondary flex w-full flex-col items-center">
      <div className="relative flex w-full items-center justify-center bg-white p-5">
        <button type="button" onClick={handlePrevPage}>
          <Icon
            id="chevron-left"
            className="absolute left-5 top-1/2 size-6 -translate-y-1/2"
          />
        </button>
        <p className="h2 text-text-normal">회원가입</p>
        <div
          className={clsx(
            'absolute bottom-0 left-0 h-[6px] rounded-r-[100px] bg-[#5592FC]',
            { 'w-1/2': step === 1, 'w-full': step === 2 }
          )}
        />
      </div>
      <div className="flex min-h-[calc(100vh-64px)] w-full max-w-3xl flex-col bg-white px-6 py-8">
        <JoinForm step={step} handleStep={handleStep} />
      </div>
    </div>
  )
}

export default JoinPage
