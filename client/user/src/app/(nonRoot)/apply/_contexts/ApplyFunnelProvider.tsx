'use client'

import { useFunnel } from '../_hooks/useFunnel'
import type { ApplySteps } from '../_types/funnel'
import { createContext, useContext } from 'react'

type ApplyStep = keyof ApplySteps

type FunnelContextType = {
  step: ApplyStep
  context: ApplySteps[ApplyStep]
  setStep: (step: ApplyStep, context: ApplySteps[ApplyStep]) => void
}

const FunnelContext = createContext<FunnelContextType | null>(null)

export const ApplyFunnelProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const funnel = useFunnel<ApplyStep, ApplySteps[ApplyStep]>('Step1', {
    books: [],
  } as ApplySteps[ApplyStep])

  return (
    <FunnelContext.Provider value={funnel}>{children}</FunnelContext.Provider>
  )
}

export const useApplyFunnel = () => {
  const context = useContext(FunnelContext)
  if (!context) {
    throw new Error('useApplyFunnel must be used within ApplyFunnelProvider')
  }
  return context
}
