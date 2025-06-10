'use client'

import { StepSheet } from '@/app/(nonRoot)/apply/_components'
import Onboarding from '@/app/(nonRoot)/apply/_components/Onboarding/OnboardingContent'
import StepSection from '@/components/StepSection'
import { useAuth } from '@tookscan/hooks'
import clsx from 'clsx'
import { useEffect, useState } from 'react'
import { useStepNavigation } from './_hooks/useStepNavigation'
import { useStepTransition } from './_hooks/useStepTransition'
import { useApplyFunnelStore } from './_stores/useApplyFunnelStore'
import { useExitPreventionStore } from './_stores/useExitPreventionStore'
import type { ApplyStep } from './_types/funnel'

const Apply = () => {
  const { step, goToPrevStep, currentStepNumber, goToNextStep } =
    useStepNavigation()
  const { setShowExitModal, setTargetPath } = useExitPreventionStore()
  const { isLogin, isLoading: authIsLoading } = useAuth()
  const [isOnboarding, setIsOnboarding] = useState(false)
  const { reset } = useApplyFunnelStore()

  const stepDetails: Record<ApplyStep, { title: string; description: string }> =
    {
      Step1: {
        title: '주문서를\n작성해주세요',
        description: 'PDF로 변환할 책 정보를 입력해주세요.',
      },
      Step2: {
        title: '주문 내역과\n예상 금액을 확인해 주세요',
        description: '정확한 금액은 책 받은 후 견적으로 받을 수 있어요',
      },
      Step3: {
        title: '주문하신 상품을\n어디로 보내드릴까요?',
        description: 'PDF와 책 받을 정보를 입력해주세요.',
      },
    }

  // 트랜지션 상태 관리
  const transitionState = useStepTransition(currentStepNumber, 400)

  // 로그인 여부에 따른 Onboarding 노출
  useEffect(() => {
    if (!isLogin && !authIsLoading) setIsOnboarding(true)
    else setIsOnboarding(false)
  }, [isLogin, authIsLoading])

  const handlePrevPage = () => {
    if (step === 'Step1') {
      setTargetPath(null)
      setShowExitModal(true)
    } else {
      // 다른 단계에서는 이전 단계로 이동
      goToPrevStep()
    }
  }
  // 페이지 이탈 시 초기화
  useEffect(() => {
    return () => {
      reset()
    }
  }, [])

  return (
    <div className="flex w-full flex-col items-center">
      {isOnboarding && <Onboarding onClose={() => setIsOnboarding(false)} />}

      <div
        className={clsx(
          'flex w-full max-w-[72rem] flex-col items-center',
          step === 'Step2' ? '' : 'px-6',
          'py-8'
        )}
      >
        <div className={clsx('w-full', step === 'Step2' ? 'px-6' : '')}>
          <StepSection
            stepData={stepDetails}
            currentStep={step}
            handlePrevPage={handlePrevPage}
          />
        </div>

        <div className="flex w-full flex-col items-start">
          <div
            className={clsx(
              'w-full transition-all duration-300',
              transitionState === 'entering' && 'translate-x-0 opacity-100',
              transitionState === 'exiting' && '-translate-x-10 opacity-0'
            )}
          >
            <StepSheet step={step} goToNextStep={goToNextStep} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Apply
