'use client'

import { JoinForm } from '@/app/(nonRoot)/auth/join/_components'
import { Icon } from '@tookscan/components'
import { useIsMobile } from '@tookscan/hooks'
import clsx from 'clsx'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const JoinPage = () => {
  const router = useRouter()
  const [step, setStep] = useState<number>(1)
  const { topHeightSize } = useIsMobile()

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
      <div className="z-50">
        <div
          className={clsx(
            'fixed flex w-full items-center justify-center bg-white p-5',
            topHeightSize
          )}
        >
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
      </div>
      <div
        className={clsx(
          'flex w-full items-center',

          topHeightSize
        )}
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
