import React from 'react'

interface StepIndicatorProps {
  currentStep: number
}

export const StepIndicator = ({ currentStep }: StepIndicatorProps) => {
  return (
    <div className="flex justify-center space-x-4">
      <div className="flex flex-col items-center">
        <div className="body2 flex items-center justify-center">
          {[1, 2].map((step, index, arr) => (
            <React.Fragment key={step}>
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full font-bold text-white lg:h-12 lg:w-12 ${
                  step <= currentStep ? 'bg-blue-500' : 'bg-gray-300'
                }`}
              >
                {step}
              </div>
              {index < arr.length - 1 && (
                <hr className="border-blue-primary flex w-8 border-t-2 lg:w-12" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  )
}
