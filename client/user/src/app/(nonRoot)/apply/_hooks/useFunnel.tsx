import type { ReactNode, FC } from 'react'
import { isValidElement, useState, createContext, useContext } from 'react'

type StepProps = {
  name: string
  children: ReactNode
}

type FunnelProps = {
  children: ReactNode[]
}

interface FunnelComponent extends FC<FunnelProps> {
  Step: FC<StepProps>
}

type UseFunnelReturn<T, C> = {
  Funnel: FunnelComponent
  setStep: (step: T, context?: C) => void
  step: T
  context: C
}

const FunnelContext = createContext<{
  setStep: (step: unknown, context?: unknown) => void
  step: unknown
  context: unknown
} | null>(null)

export function useFunnel<T extends string, C = unknown>(
  initialStep: T,
  initialContext: C,
): UseFunnelReturn<T, C> {
  const [step, setStep] = useState<T>(initialStep)
  const [context, setContext] = useState<C>(initialContext)

  const Step: FC<StepProps> = ({ children }) => {
    return <>{children}</>
  }

  const Funnel: FunnelComponent = ({ children }) => {
    const currentStep = children.find(
      (child: ReactNode) =>
        isValidElement(child) &&
        (child as React.ReactElement<StepProps>).props.name === step,
    )
    return <>{currentStep}</> || <></>
  }

  Funnel.Step = Step

  const updateStep = (newStep: T, newContext?: C) => {
    setStep(newStep)
    if (newContext) {
      setContext(newContext)
    }
  }

  return { Funnel, setStep: updateStep, step, context }
}

export const useFunnelContext = () => {
  const context = useContext(FunnelContext)
  if (!context) {
    throw new Error('useFunnelContext must be used within a FunnelProvider')
  }
  return context
}
