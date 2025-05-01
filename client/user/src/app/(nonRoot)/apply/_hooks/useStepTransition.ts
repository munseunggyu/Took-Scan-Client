'use client'

import { useEffect, useState } from 'react'

type TransitionState = 'entering' | 'entered' | 'exiting'

/**
 * 단계 전환 시 트랜지션 상태를 관리하는 커스텀 훅
 *
 * @param currentStep 현재 단계
 * @param duration 트랜지션 지속 시간 (ms)
 * @returns 현재 트랜지션 상태
 */
export function useStepTransition(
  currentStep: number,
  duration: number
): TransitionState {
  const [transitionState, setTransitionState] =
    useState<TransitionState>('entered')
  const [prevStep, setPrevStep] = useState(currentStep)

  useEffect(() => {
    // 단계가 변경된 경우에만 트랜지션 처리
    if (currentStep !== prevStep) {
      // 먼저 퇴장 애니메이션 실행
      setTransitionState('exiting')

      // 퇴장 애니메이션 완료 후 단계 업데이트 및 진입 애니메이션 시작
      const exitTimer = setTimeout(() => {
        setPrevStep(currentStep)
        setTransitionState('entering')

        // 진입 애니메이션 완료 후 상태 업데이트
        const enterTimer = setTimeout(() => {
          setTransitionState('entered')
        }, duration)

        return () => clearTimeout(enterTimer)
      }, duration)

      return () => clearTimeout(exitTimer)
    }
  }, [currentStep, duration, prevStep])

  return transitionState
}
