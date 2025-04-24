import { Icon } from '@tookscan/components'
import { useIsMobile } from '@tookscan/hooks'
import clsx from 'clsx'

interface Props {
  handlePrevPage: () => void
  stepData: Record<string, { title?: string; description?: string }>
  title?: string
  currentStep: string
  totalStep?: number
}

const SetpSection = ({
  handlePrevPage,
  title,
  stepData,
  currentStep,
  totalStep,
}: Props) => {
  const { isLargeScreen } = useIsMobile()
  const stepLength = Object.keys(stepData).length
  const currentStepIndex = Object.keys(stepData).indexOf(currentStep) + 1

  stepData
  return (
    <div
      className={clsx(
        'mx-auto mb-2 flex w-full max-w-[32rem] flex-col justify-start gap-2 px-2'
      )}
    >
      <div className="flex items-center justify-between text-blue-primary btn2">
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
        <span>
          {currentStepIndex}/{totalStep ?? stepLength}
        </span>
      </div>
      <div className="space-y-2 pb-4">
        {title && (
          <h2 className={clsx('font-semibold text-blue-primary btn1')}>
            {title}
          </h2>
        )}
        <p className={clsx('whitespace-break-spaces font-bold title2')}>
          {stepData[currentStep].title || '잘못된 단계입니다.'}
        </p>
        {stepData[currentStep]?.description && (
          <p
            className={clsx(
              '!mt-1 whitespace-break-spaces text-text-alternative body2'
            )}
          >
            {stepData[currentStep].description}
          </p>
        )}
      </div>
    </div>
  )
}

export default SetpSection
