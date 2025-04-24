'use client'

import { StepSheet } from '@/app/(nonRoot)/apply/_components'
import Onboarding from '@/app/(nonRoot)/apply/_components/Onboarding/OnboardingContent'
import { ConfirmLeaveSheet } from '@tookscan/components/ui/Modal'
import { useAuth } from '@tookscan/hooks'
import clsx from 'clsx'
import { useApplyFunnelStore } from './_stores/useApplyFunnelStore'

import SetpSection from '@/components/SetpSection'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
const Apply = () => {
  // Zustand 스토어로부터 상태와 업데이트 함수 사용
  const { step } = useApplyFunnelStore()
  const [transitionState, setTransitionState] = useState<
    'entering' | 'entered' | 'exiting'
  >('entered')
  const { isLogin, isLoading: authIsLoading } = useAuth()
  const [isOnboarding, setIsOnboarding] = useState(false)
  const router = useRouter()

  const stepDetails = {
    Step1_1: {
      title: '주문 내역과\n예상 금액을 확인해 주세요',
      description: 'PDF로 변환할 책 정보를 입력해주세요.',
    },
    Step1_2: {
      title: '주문하신 상품을\n어디로 보내드릴까요?',
      description: '정확한 금액은 책 받은 후 견적으로 받을 수 있어요.',
    },
    Step2_1: {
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
    if (step === 'Step1_1') {
      router.back()
      return
    }

    setTransitionState('exiting')

    setTimeout(() => {
      router.back()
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
          currentStep={step === 'Step2_1' ? 'Step1_2' : 'Step1_1'}
          handlePrevPage={() => {
            handlePrevPage()
          }}
          totalStep={2}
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
      <ConfirmLeaveSheet isConfirm={step !== 'Step1_1'} />
    </div>
  )
}

export default Apply
