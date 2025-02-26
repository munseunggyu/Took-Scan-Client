import React from 'react'

interface StepIndicatorProps {
  currentStep: number
}

export const StepIndicator = ({ currentStep }: StepIndicatorProps) => {
  return (
    <div className="mb-6 flex justify-center space-x-4">
      <div className="flex flex-col items-center">
        <div className="flex items-center justify-center">
          {[1, 2].map((step, index, arr) => (
            <React.Fragment key={step}>
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold text-white ${
                  step <= currentStep ? 'bg-blue-500' : 'bg-gray-300'
                }`}
              >
                {step}
              </div>
              {index < arr.length - 1 && (
                <hr className="flex w-12 border-t-2 border-blue-primary" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  )
}
