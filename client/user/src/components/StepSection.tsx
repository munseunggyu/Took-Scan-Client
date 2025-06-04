import { Icon } from '@tookscan/components'
import { useIsMobile } from '@tookscan/hooks'
import clsx from 'clsx'

interface Props {
  handlePrevPage: () => void
  stepData: Record<string, { title?: string; description?: string }>
  title?: string
  currentStep?: string
  totalStep?: number
}

const StepSection = ({
  handlePrevPage,
  title,
  stepData,
  currentStep,
  totalStep,
}: Props) => {
  const { isLargeScreen } = useIsMobile()
  const stepKeys = Object.keys(stepData)
  const stepLength = stepKeys.length
  const currentStepKey = currentStep ?? stepKeys[0]
  const currentStepIndex = stepKeys.indexOf(currentStepKey) + 1

  return (
    <div
      className={clsx(
        'mx-auto mb-2 flex w-full max-w-[32rem] flex-col justify-start gap-2 px-2'
      )}
    >
      <div className="text-blue-primary btn2 flex items-center justify-between">
        <button
          className={clsx('flex items-center py-2.5')}
          onClick={handlePrevPage}
        >
          <Icon
            id="arrow"
            className={clsx(
              'ml-auto rotate-90 transition-transform',
              isLargeScreen ? 'h-6 w-6' : 'h-4 w-4'
            )}
          />{' '}
          <span className="relative top-0.5">이전</span>
        </button>
        {stepLength > 1 && currentStep && (
          <span>
            {currentStepIndex}/{totalStep ?? stepLength}
          </span>
        )}
      </div>
      <div className="space-y-2 pb-4">
        {title && (
          <h2 className={clsx('text-blue-primary btn1 font-semibold')}>
            {title}
          </h2>
        )}
        <p className={clsx('title2 whitespace-break-spaces font-bold')}>
          {stepData[currentStepKey].title || '잘못된 단계입니다.'}
        </p>
        {stepData[currentStepKey]?.description && (
          <p
            className={clsx(
              'text-text-alternative body2 !mt-1 whitespace-break-spaces'
            )}
          >
            {stepData[currentStepKey].description}
          </p>
        )}
      </div>
    </div>
  )
}

export default StepSection
