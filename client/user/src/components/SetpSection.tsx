import { Icon } from '@tookscan/components'
import clsx from 'clsx'

interface Props {
  handlePrevPage: () => void
  stepData: Record<string, { title: string; description?: string }>
  title: string
  currentStep: string
}

const SetpSection = ({
  handlePrevPage,
  title,
  stepData,
  currentStep,
}: Props) => {
  const stepKeys = Object.keys(stepData)
  return (
    <div
      className={clsx(
        'mx-auto mb-2 flex w-full max-w-[32rem] flex-col justify-start gap-2',
      )}
    >
      <div className="space-y-2 px-2 py-4">
        <div className={clsx('flex flex-row gap-2')}>
          {stepKeys.map((key) => (
            <Icon
              key={key}
              id="ellipse"
              width={8}
              height={8}
              className={clsx(
                key === currentStep ? 'text-blue-primary' : 'text-gray-300',
              )}
            />
          ))}
        </div>
        <h2 className={clsx('font-semibold text-blue-primary btn1')}>
          {title}
        </h2>
        <p className={clsx('whitespace-break-spaces font-bold title2')}>
          {stepData[currentStep].title || '잘못된 단계입니다.'}
        </p>
        {stepData[currentStep]?.description && (
          <p
            className={clsx(
              '!mt-1 whitespace-break-spaces text-text-alternative body2',
            )}
          >
            {stepData[currentStep].description}
          </p>
        )}
      </div>
      <button
        className={clsx('flex py-2.5 text-blue-primary btn2')}
        onClick={handlePrevPage}
      >
        &lt; 이전으로
      </button>
    </div>
  )
}

export default SetpSection
