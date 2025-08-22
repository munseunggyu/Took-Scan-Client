'use client'

import { StepSheet } from '@/app/(nonRoot)/apply/_components'
import Onboarding from '@/app/(nonRoot)/apply/_components/Onboarding/OnboardingContent'
import { useDevice } from '@/components/common/DeviceProvider'
import { ProgressHeader } from '@/components/Header/ProgressHeader'
import { useAuth } from '@tookscan/hooks'
import clsx from 'clsx'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useStepNavigation } from './_hooks/useStepNavigation'
import { useStepTransition } from './_hooks/useStepTransition'
import { useApplyFunnelStore } from './_stores/useApplyFunnelStore'
import type { ApplyStep } from './_types/funnel'

const Apply = () => {
  const { step, currentStepNumber, goToNextStep } = useStepNavigation()
  const router = useRouter()
  const { isMobile } = useDevice()
  const { isLogin, isLoading: authIsLoading } = useAuth()
  const [isOnboarding, setIsOnboarding] = useState(false)
  const { reset } = useApplyFunnelStore()
  const stepDetails: Record<ApplyStep, { title: string; description: string }> =
    {
      Step1: {
        title: `주문서를${isMobile ? '\n' : ' '}작성해주세요`,
        description: 'PDF로 스캔할 책 정보를 입력해주세요.',
      },
      Step2: {
        title: '주문 내역과\n예상 금액을 확인해 주세요',
        description: '책이 도착하면 최종 금액과 결제 방법을 안내해드려요.',
      },
      Step3: {
        title: '주문하신 상품을\n어디로 보내드릴까요?',
        description: '이메일과 배송지를 입력해주세요.',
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
    router.back()
  }
  // 페이지 이탈 시 초기화
  useEffect(() => {
    return () => {
      reset()
    }
  }, [])

  return (
    <div className="flex w-full flex-col">
      <ProgressHeader
        title="스캔하기"
        prgressWidth={step !== 'Step3' ? '50%' : '100%'}
        handlePrevPage={handlePrevPage}
      />
      {isOnboarding && <Onboarding onClose={() => setIsOnboarding(false)} />}

      <div
        className={clsx(
          'flex w-full flex-col items-center',
          'px-6 lg:px-10',
          'py-8 lg:py-10'
        )}
      >
        <div className={clsx('w-full')}>
          <div className="py-4">
            <p className="title2 whitespace-break-spaces">
              {stepDetails[step].title || '잘못된 단계입니다.'}
            </p>
            {stepDetails[step]?.description && (
              <p className="text-text-alternative body2 whitespace-break-spaces">
                {stepDetails[step].description}
              </p>
            )}
          </div>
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
