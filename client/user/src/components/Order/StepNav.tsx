import { steps } from '@/utils'
import React from 'react'

interface StepNavProps {
  currentStepIndex: number
}

export const StepNav = ({ currentStepIndex }: StepNavProps) => {
  return (
    <nav className="mb-4 flex items-center gap-1.5">
      {steps.map((step, idx) => (
        <React.Fragment key={step.value}>
          <span
            className={
              idx === currentStepIndex
                ? 'font-semibold text-blue-500'
                : 'text-gray-500'
            }
          >
            {step.label}
          </span>
          {idx < steps.length - 1 && (
            <span className="text-gray-400"> &gt; </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  )
}
