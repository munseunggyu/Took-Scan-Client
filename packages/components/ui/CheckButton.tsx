import clsx from 'clsx'
import { Icon } from '../../components'

interface CheckButtonProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  isChecked?: boolean
  size: 'sm' | 'lg'
}

export const CheckButton = ({
  id,
  isChecked,
  size,
  disabled,
  ...rest
}: CheckButtonProps) => {
  const buttonSize = size === 'lg' ? 'h-[24px] w-[24px]' : 'h-[16px] w-[16px]'
  const iconSize =
    size === 'lg' ? { width: 16, height: 16 } : { width: 10, height: 10 }

  return (
    <label className="relative z-10 flex">
      <input
        id={id}
        type="checkbox"
        className={clsx(
          'flex appearance-none items-center justify-center rounded-full',
          buttonSize,
          isChecked
            ? disabled
              ? 'bg-black-600'
              : 'bg-blue-primary text-white'
            : 'border border-gray-300 bg-white'
        )}
        disabled={disabled}
        {...rest}
      />
      {isChecked && (
        <Icon
          id="check"
          {...iconSize}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform text-white"
        />
      )}
    </label>
  )
}
