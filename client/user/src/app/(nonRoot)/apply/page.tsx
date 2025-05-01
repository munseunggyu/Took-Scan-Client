'use client'

import { StepSheet } from '@/app/(nonRoot)/apply/_components'
import Onboarding from '@/app/(nonRoot)/apply/_components/Onboarding/OnboardingContent'
import SetpSection from '@/components/SetpSection'
import { useAsyncConfirmDialog } from '@tookscan/components'
import { useAuth } from '@tookscan/hooks'
import clsx from 'clsx'
import type { NavigateOptions } from 'next/dist/shared/lib/app-router-context.shared-runtime'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useStepNavigation } from './_hooks/useStepNavigation'
import { useApplyFunnelStore } from './_stores/useApplyFunnelStore'
import type { ApplyStep } from './_types/funnel'

const Apply = () => {
  // Zustand 스토어로부터 상태와 업데이트 함수 사용
  const { reset } = useApplyFunnelStore()
  const { step, prevStep, nextStep, totalSteps } = useStepNavigation()
  const [transitionState, setTransitionState] = useState<
    'entering' | 'entered' | 'exiting'
  >('entered')
  const { isLogin, isLoading: authIsLoading } = useAuth()
  const [isOnboarding, setIsOnboarding] = useState(false)
  const router = useRouter()

  const stepDetails: Record<ApplyStep, { title: string; description: string }> =
    {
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
    if (step === 'Step1') {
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

  const isConfirm = step !== 'Step1' // 작성완료가 아니면 다 false
  const { openAsyncDialog } = useAsyncConfirmDialog()
  useEffect(() => {
    const originPush = router.push
    const newPush = async (
      href: string,
      options?: NavigateOptions | undefined
    ): Promise<void> => {
      if (isConfirm) {
        reset()
        originPush(href, options)
        return
      }
      const good = await openAsyncDialog('나가기', '나가시겠습니까?')
      if (good) {
        originPush(href, options)
        reset()
        return
      }
    }
    router.push = newPush
    return () => {
      router.push = originPush
    }
  }, [isConfirm, openAsyncDialog, router])

  // 뒤로가기 이벤트 막기
  const isClickedFirst = useRef(false)

  const handlePopState = useCallback(async () => {
    if (step === 'Step2' || step === 'Step3') {
      history.pushState(null, '', '')
      prevStep()
      return
    }

    const good = await openAsyncDialog('나가기', '나가시겠습니까?')
    if (!good) {
      history.pushState(null, '', '')
      return
    }
    history.back()
    reset()
  }, [isConfirm, openAsyncDialog, step])

  useEffect(() => {
    if (!isClickedFirst.current) {
      history.pushState(null, '', '')
      isClickedFirst.current = true
    }
  }, [])

  useEffect(() => {
    window.addEventListener('popstate', handlePopState)
    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [handlePopState])

  return (
    <div className="flex w-full flex-col items-center">
      {/* 상단 배너 */}
      {isOnboarding && <Onboarding onClose={() => setIsOnboarding(false)} />}

      {/* 메인 컨테이너: 화면 크기에 맞춰 최대 72rem, 패딩 조절 */}
      <div
        className={clsx(
          'flex w-full max-w-[72rem] flex-col items-center',
          step === 'Step2' ? '' : 'px-4',
          'py-10 sm:py-16 md:py-20'
        )}
      >
        <SetpSection
          stepData={stepDetails}
          currentStep={step}
          handlePrevPage={handlePrevPage}
          totalStep={totalSteps}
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
            <StepSheet step={step} nextStep={nextStep} />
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

export default Apply
