import clsx from 'clsx'
import { Icon } from '../../components'

interface CheckButtonProps {
  isChecked?: boolean
  onClick: () => void
  size: 'sm' | 'lg'
  disabled?: boolean
}

export const CheckButton = ({
  isChecked,
  onClick,
  size,
  disabled,
}: CheckButtonProps) => {
  const buttonSize = size === 'lg' ? 'h-[24px] w-[24px]' : 'h-[16px] w-[16px]'
  const iconSize =
    size === 'lg' ? { width: 16, height: 16 } : { width: 10, height: 10 }

  return (
    <div className="z-10 flex">
      <button
        className={clsx(
          'flex items-center justify-center rounded-full',
          buttonSize,
          isChecked
            ? disabled
              ? 'bg-black-600'
              : 'bg-blue-primary text-white'
            : 'border border-gray-300 bg-white'
        )}
        onClick={onClick}
        disabled={disabled}
      >
        {isChecked && <Icon id="check" {...iconSize} className="text-white" />}
      </button>
    </div>
  )
}
