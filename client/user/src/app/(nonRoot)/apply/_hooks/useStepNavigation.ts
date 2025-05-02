'use client'

import { useIsMobile } from '@tookscan/hooks'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import type { ApplyStep } from '../_types/funnel'

const MOBILE_STEPS: ApplyStep[] = ['Step1', 'Step2', 'Step3']
const PC_STEPS: ApplyStep[] = ['Step1', 'Step2']

export function useStepNavigation() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { isLargeScreen } = useIsMobile()
  const STEPS = isLargeScreen ? PC_STEPS : MOBILE_STEPS
  const stepParam = searchParams.get('step') || 'Step1'
  const step = STEPS.includes(stepParam as ApplyStep)
    ? (stepParam as ApplyStep)
    : 'Step1'

  const [completedSteps, setCompletedSteps] = useState<ApplyStep[]>([])

  // 이전 단계를 추적하기 위한 ref
  const prevStepRef = useRef<ApplyStep | null>(null)

  // 현재 스텝의 인덱스 계산
  const currentStepIndex = STEPS.indexOf(step)
  const totalSteps = STEPS.length
  const currentStepNumber = currentStepIndex + 1

  // 이전 스텝과 다음 스텝 계산
  const prevStep = currentStepIndex > 0 ? STEPS[currentStepIndex - 1] : null
  const nextStep =
    currentStepIndex < totalSteps - 1 ? STEPS[currentStepIndex + 1] : null

  // Redirect to Step1 if invalid step or no query string
  useEffect(() => {
    // 쿼리 스트링이 없는 경우 Step1으로 리다이렉트
    if (!searchParams.has('step')) {
      router.replace('/apply?step=Step1')
      return
    }

    // 유효하지 않은 스텝인 경우 Step1으로 리다이렉트
    if (!STEPS.includes(stepParam as ApplyStep)) {
      router.replace('/apply?step=Step1')
      return
    }

    // 이동 방향 확인 (뒤로 가는지 앞으로 가는지)
    const isMovingBackward = prevStepRef.current
      ? STEPS.indexOf(step) < STEPS.indexOf(prevStepRef.current)
      : false

    // 뒤로 이동하는 경우에는 단계 완료 검사를 건너뜀
    if (!isMovingBackward && step !== 'Step1') {
      const previousStep = step === 'Step2' ? 'Step1' : 'Step2'
      if (!completedSteps.includes(previousStep)) {
        const lastCompletedStep =
          completedSteps.length > 0
            ? completedSteps[completedSteps.length - 1]
            : 'Step1'
        router.replace(`/apply?step=${lastCompletedStep}`)
        return
      }
    }

    // 현재 단계를 이전 단계 ref에 저장
    prevStepRef.current = step
  }, [step, completedSteps, router, stepParam, searchParams])

  const completeStep = (stepToComplete: ApplyStep) => {
    if (!completedSteps.includes(stepToComplete)) {
      setCompletedSteps((prev) => [...prev, stepToComplete])
    }
  }

  const goToNextStep = () => {
    if (nextStep) {
      completeStep(step)
      router.push(`/apply?step=${nextStep}`)
    }
  }

  const goToPrevStep = () => {
    if (prevStep) {
      router.push(`/apply?step=${prevStep}`)
    }
  }

  return {
    step,
    nextStep: goToNextStep,
    prevStep: goToPrevStep,
    totalSteps,
    currentStepNumber,
  }
}
