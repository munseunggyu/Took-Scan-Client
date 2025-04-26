'use client'

import clsx from 'clsx'

interface ToggleButtonProps {
  isChecked: boolean
  onChange: (checked: boolean) => void
}

export const ToggleButton = ({ isChecked, onChange }: ToggleButtonProps) => {
  return (
    <button
      type='button'
      className={clsx(
        'relative inline-flex h-8 w-[62px] items-center rounded-full transition-colors',
        isChecked ? 'bg-[#5286F9]' : 'bg-[#B2B8C6]',
      )}
      onClick={() => onChange(!isChecked)}
    >
      {isChecked && (
        <span
          className={clsx(
            'relative top-[1px] inline-block translate-x-3 transform rounded-full text-white transition-transform caption2',
          )}
        >
          ON
        </span>
      )}
      <span
        className={clsx(
          'inline-block h-6 w-6 transform rounded-full bg-white py-2 transition-transform ',
          isChecked
            ? 'lg:translate-x-[18px] translate-x-[22px]'
            : 'translate-x-1',
        )}
      />
      {!isChecked && (
        <span
          className={clsx(
            'relative top-[1px] inline-block transform rounded-full text-white transition-transform caption2',
            'translate-x-3',
          )}
        >
          OFF
        </span>
      )}
    </button>
  )
}
