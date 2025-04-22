'use client'

import { StepSheet } from '@/app/(nonRoot)/apply/_components'
import Onboarding from '@/app/(nonRoot)/apply/_components/Onboarding/OnboardingContent'
import { useAuth } from '@tookscan/hooks'
import clsx from 'clsx'
import { useApplyFunnelStore } from './_stores/useApplyFunnelStore'

import SetpSection from '@/components/SetpSection'
import { useEffect, useState } from 'react'

const ApplyContent = () => {
  // Zustand 스토어로부터 상태와 업데이트 함수 사용
  const { step, context, setStep } = useApplyFunnelStore()
  const [transitionState, setTransitionState] = useState<
    'entering' | 'entered' | 'exiting'
  >('entered')
  const { isLogin, isLoading: authIsLoading } = useAuth()
  const [isOnboarding, setIsOnboarding] = useState(false)

  const stepDetails = {
    Step1: {
      title: '주문 내역과\n예상 금액을 확인해 주세요',
      description: 'PDF로 변환할 책 정보를 입력해주세요.',
    },
    Step2: {
      title: '주문하신 상품을\n어디로 보내드릴까요?',
      description: '정확한 금액은 책 받은 후 견적으로 받을 수 있어요.',
    },
    Step3: {
      title: '주문하신 상품을\n어디로 보내드릴까요?',
      description: '정확한 금액은 책 받은 후 견적으로 받을 수 있어요.',
    },
  }

  // 로그인 여부에 따른 Onboarding 노출
  useEffect(() => {
    if (!isLogin && !authIsLoading) setIsOnboarding(true)
    else setIsOnboarding(false)
  }, [isLogin, authIsLoading])

  // 이전 페이지 이동 로직
  const handlePrevPage = () => {
    if (transitionState !== 'entered') return

    // if (isDropdownOpen) {
    //   setIsDropdownOpen(false)
    // }
    setTransitionState('exiting')

    setTimeout(() => {
      // 단계에 따라 이전 단계로 이동 (Step2 → Step1, Step3 → Step2)
      if (step === 'Step2') {
        setStep('Step1', { books: context.books })
      } else if (step === 'Step3') {
        setStep('Step2', { ...context })
      }
      setTransitionState('entering')
    }, 400)
  }

  // 단계 전환 시 애니메이션 상태 업데이트
  useEffect(() => {
    if (transitionState !== 'exiting') {
      setTransitionState('entering')
      setTimeout(() => setTransitionState('entered'), 100)
    }
  }, [step, transitionState])

  // 페이지 떠날 때 경고: 작성 중인 내용이 있으면 알림
  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (context.books.length > 0) {
        event.preventDefault()
        event.returnValue = '페이지를 나가시면 작성 중인 내용이 사라집니다! '
      }
    }
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [context.books])

  return (
    <div className="flex w-full flex-col items-center">
      {/* 상단 배너 */}
      {isOnboarding && <Onboarding onClose={() => setIsOnboarding(false)} />}

      {/* 메인 컨테이너: 화면 크기에 맞춰 최대 72rem, 패딩 조절 */}
      <div
        className={clsx(
          'flex w-full max-w-[72rem] flex-col items-center',
          'px-4',
          'py-10 sm:py-16 md:py-20'
        )}
      >
        <SetpSection
          stepData={stepDetails}
          currentStep={step.toString()}
          handlePrevPage={() => {
            handlePrevPage()
          }}
        />

        {/* 데스크톱(LG 이상)에서 row 레이아웃 */}
        <div className="flex w-full flex-col items-start lg:flex-row lg:gap-4 xl:gap-12">
          <div
            className={clsx(
              'w-full transition-all duration-300',
              transitionState === 'entering' && 'translate-x-0 opacity-100',
              transitionState === 'exiting' && '-translate-x-10 opacity-0'
            )}
          >
            {/* 왼쪽 영역 (StepSheet) */}
            <StepSheet />
          </div>

          {/* 데스크톱에서만 보이는 Purchase */}
          {/* <div className="hidden w-full lg:block">
            <Purchase
              isDropdownOpen={isDropdownOpen}
              setIsDropdownOpen={setIsDropdownOpen}
            />
          </div> */}
        </div>
      </div>
    </div>
  )
}

// Zustand 스토어를 사용하는 경우 Provider가 필요없으므로, 바로 ApplyContent를 노출
const Apply = () => <ApplyContent />

export default Apply
