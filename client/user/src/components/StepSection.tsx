import { Button } from '@tookscan/components'
import clsx from 'clsx'

interface Props {
  handlePrevPage: () => void
  stepData: Record<string, { title?: string; description?: string }>
  currentStep?: string
}

const StepSection = ({ handlePrevPage, stepData, currentStep }: Props) => {
  const stepKeys = Object.keys(stepData)
  const currentStepKey = currentStep ?? stepKeys[0]
  const totalSteps = Object.keys(stepData).length
  const currentStepIndex = stepKeys.indexOf(currentStepKey)

  return (
    <div>
      <Button
        variant="back"
        type="button"
        size="sm"
        className="mb-2"
        onClick={handlePrevPage}
      >
        이전
      </Button>
      <div className="space-y-2 py-4">
        {totalSteps > 1 && (
          // 한 단계일 때는 표시하지 않음
          <div className="flex items-center gap-2">
            {Array.from({ length: totalSteps }, (_, index) => (
              <div
                key={stepKeys[index]}
                className={clsx(
                  'h-2 w-2 rounded-full transition-colors duration-200',
                  {
                    'bg-blue-primary': index === currentStepIndex,
                    'bg-black-200': index !== currentStepIndex,
                  }
                )}
              />
            ))}
          </div>
        )}

        <p className="title2 whitespace-break-spaces">
          {stepData[currentStepKey].title || '잘못된 단계입니다.'}
        </p>
        {stepData[currentStepKey]?.description && (
          <p className="text-text-alternative body2 whitespace-break-spaces">
            {stepData[currentStepKey].description}
          </p>
        )}
      </div>
    </div>
  )
}

export default StepSection
