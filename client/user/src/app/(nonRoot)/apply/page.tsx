'use client'

import {
  PageInfo,
  Purchase,
  StepSheet,
} from '@/app/(nonRoot)/apply/_components'
import Onboarding from '@/app/(nonRoot)/apply/_components/Onboarding/OnboardingContent'
import { useApplyFunnelStore } from './_stores/useApplyFunnelStore'
import { isPromotionDeploy } from '@/utils'
import { Banner } from '@tookscan/components'
import { useAuth } from '@tookscan/hooks'
import clsx from 'clsx'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

const ApplyContent = () => {
  // Zustand 스토어로부터 상태와 업데이트 함수 사용
  const { step, context, setStep } = useApplyFunnelStore()
  const [transitionState, setTransitionState] = useState<
    'entering' | 'entered' | 'exiting'
  >('entered')
  const { isLogin, isLoading: authIsLoading } = useAuth()
  const [isOnboarding, setIsOnboarding] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const router = useRouter()

  // 데모 운영 중지 체크
  useEffect(() => {
    if (isPromotionDeploy()) {
      alert('데모 운영 기간이 끝났습니다.')
      router.push('/')
    }
  }, [router])

  // 로그인 여부에 따른 Onboarding 노출
  useEffect(() => {
    if (!isLogin && !authIsLoading) setIsOnboarding(true)
    else setIsOnboarding(false)
  }, [isLogin, authIsLoading])

  // 이전 페이지 이동 로직
  const handlePrevPage = () => {
    if (transitionState !== 'entered') return

    if (isDropdownOpen) {
      setIsDropdownOpen(false)
    }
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
        event.returnValue =
          '페이지를 나가시면 작성 중인 내용이 사라집니다! '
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
      <Banner type={3} />
      {isOnboarding && <Onboarding onClose={() => setIsOnboarding(false)} />}

      {/* 메인 컨테이너: 화면 크기에 맞춰 최대 72rem, 패딩 조절 */}
      <div
        className={clsx(
          'flex w-full max-w-[72rem] flex-col items-center gap-6',
          'px-4',
          'py-10 sm:py-16 md:py-20'
        )}
      >
        {/* 단계 안내 (PageInfo) */}
        <PageInfo
          handlePrevPage={handlePrevPage}
          setIsDropdownOpen={setIsDropdownOpen}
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
          <div className="hidden w-full lg:block">
            <Purchase
              isDropdownOpen={isDropdownOpen}
              setIsDropdownOpen={setIsDropdownOpen}
            />
          </div>
        </div>
      </div>

      {/* 모바일/태블릿 (lg 미만)에서는 Purchase를 화면 하단에 고정 */}
      {context.books.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-30 block lg:hidden">
          <Purchase
            isDropdownOpen={isDropdownOpen}
            setIsDropdownOpen={setIsDropdownOpen}
          />
        </div>
      )}
    </div>
  )
}

// Zustand 스토어를 사용하는 경우 Provider가 필요없으므로, 바로 ApplyContent를 노출
const Apply = () => <ApplyContent />

export default Apply
