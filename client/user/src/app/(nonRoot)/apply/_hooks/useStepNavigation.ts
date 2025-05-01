'use client'

import { useIsMobile } from '@tookscan/hooks'
import { useEffect, useRef, useState } from 'react'
import type { ApplyStep } from '../_types/funnel'

// 스텝 매핑 (숫자 -> 문자열)
const STEP_MAPPING = {
  1: 'Step1',
  2: 'Step2',
  3: 'Step3',
} as const

// 스텝 역매핑 (문자열 -> 숫자)
const STEP_REVERSE_MAPPING: Record<ApplyStep, number> = {
  Step1: 1,
  Step2: 2,
  Step3: 3,
}

interface UseStepNavigationReturn {
  step: ApplyStep
  currentStepNumber: number
  totalSteps: number
  nextStep: () => Promise<void>
  prevStep: () => void
  isLastStep: boolean
}

export function useStepNavigation(): UseStepNavigationReturn {
  const [currentStep, setCurrentStep] = useState<ApplyStep>('Step1')
  const stepRef = useRef<ApplyStep>('Step1')
  const prevLargeScreenRef = useRef(false)

  const { isLargeScreen } = useIsMobile()
  const totalSteps = isLargeScreen ? 2 : 3 // 큰 화면이면 2단계, 아니면 3단계

  // 현재 스텝 번호 계산
  const currentStepNumber = STEP_REVERSE_MAPPING[currentStep]

  // currentStep이 변경될 때마다 stepRef 업데이트
  useEffect(() => {
    stepRef.current = currentStep
  }, [currentStep])

  // 화면 크기 변경 감지 - 화면 크기가 변경될 때만 스텝 조정
  useEffect(() => {
    // 화면 크기가 변경되었을 때만 실행
    if (prevLargeScreenRef.current !== isLargeScreen) {
      // 작은 화면에서 큰 화면으로 전환될 때만 스텝 조정
      if (isLargeScreen && !prevLargeScreenRef.current) {
        // 모바일 스텝 2는 PC 스텝 1로 조정
        if (currentStep === 'Step2') {
          setCurrentStep('Step1')
        }
        // 모바일 스텝 3은 PC 스텝 2로 조정
        else if (currentStep === 'Step3') {
          setCurrentStep('Step2')
        }
      }

      // 이전 화면 크기 상태 업데이트
      prevLargeScreenRef.current = isLargeScreen
    }
  }, [isLargeScreen, currentStep])

  // 다음 스텝 계산
  const getNextStep = (current: ApplyStep): ApplyStep => {
    const currentNum = STEP_REVERSE_MAPPING[current]
    const nextNum = currentNum + 1

    // 큰 화면이면 Step2까지, 작은 화면이면 Step3까지
    const maxStep = isLargeScreen ? 2 : 3

    if (nextNum > maxStep) {
      return current // 최대 스텝을 넘어가면 현재 스텝 유지
    }

    return STEP_MAPPING[nextNum as 1 | 2 | 3] as ApplyStep
  }

  // 이전 스텝 계산
  const getPrevStep = (current: ApplyStep): ApplyStep => {
    const currentNum = STEP_REVERSE_MAPPING[current]
    const prevNum = currentNum - 1

    if (prevNum < 1) {
      return current // 최소 스텝보다 작으면 현재 스텝 유지
    }

    return STEP_MAPPING[prevNum as 1 | 2 | 3] as ApplyStep
  }

  // nextStep 함수
  const nextStep = async (): Promise<void> => {
    // 마지막 스텝인지 확인
    const isLastStep = currentStepNumber === totalSteps

    if (isLastStep) {
      return
    } else {
      // 마지막 스텝이 아니면 다음 스텝으로 이동
      const nextStepValue = getNextStep(stepRef.current)
      setCurrentStep(nextStepValue)
      stepRef.current = nextStepValue
    }
  }

  const prevStep = (): void => {
    if (currentStepNumber > 1) {
      const prevStepValue = getPrevStep(currentStep)
      setCurrentStep(prevStepValue)
    }
  }

  // 현재 스텝이 마지막 스텝인지 여부
  const isLastStep = currentStepNumber === totalSteps

  return {
    step: currentStep,
    currentStepNumber,
    totalSteps,
    nextStep,
    prevStep,
    isLastStep,
  }
}
