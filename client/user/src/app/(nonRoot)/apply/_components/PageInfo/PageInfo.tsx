import { useApplyFunnel } from '@/app/(nonRoot)/apply/_contexts/ApplyFunnelProvider'
import { Icon } from '@tookscan/components'
import clsx from 'clsx'

const stepDetails: Record<string, { title: string; description: string }> = {
  Step1: {
    title: '스캔정보 입력',
    description: '스캔할 책의 정보를 작성해주세요.',
  },
  Step2: {
    title: '배송정보 입력',
    description: '책을 돌려받을 배송 정보를 입력해주세요.',
  },
  Step3: {
    title: '이용약관 동의',
    description: '이용 약관에 동의해주세요.',
  },
}

interface PageInfoProps {
  handlePrevPage: () => void
  setIsDropdownOpen: (open: boolean) => void
}

const PageInfo = ({ handlePrevPage, setIsDropdownOpen }: PageInfoProps) => {
  const { step } = useApplyFunnel()

  const stepIndex = {
    Step1: 0,
    Step2: 1,
    Step3: 2,
  }[step]

  return (
    <div className={clsx('mx-auto flex w-full flex-col justify-start gap-6')}>
      <div className={clsx('flex flex-row gap-4')}>
        {['Step1', 'Step2', 'Step3'].map((stepName, index) => (
          <Icon
            key={stepName}
            id="ellipse"
            width={16}
            height={16}
            className={clsx(
              index === stepIndex ? 'text-blue-primary' : 'text-gray-300'
            )}
          />
        ))}
      </div>
      <div className="gap-2">
        <h2 className={clsx('font-semibold text-blue-primary h2')}>
          STEP {stepIndex + 1}.
        </h2>
        <h2 className={clsx('font-bold title2')}>
          {stepDetails[step].title || '잘못된 단계입니다.'}
        </h2>
      </div>
      <p className="text-black-800 body1">
        {stepDetails[step].description || '잘못된 단계입니다.'}
      </p>
      {step !== 'Step1' && (
        <button
          className={clsx('flex text-blue-primary btn2')}
          onClick={() => {
            setIsDropdownOpen(false)
            handlePrevPage()
          }}
        >
          &lt; 이전으로
        </button>
      )}
    </div>
  )
}

export default PageInfo
