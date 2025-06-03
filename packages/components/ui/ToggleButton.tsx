'use client'

import clsx, { ClassValue } from 'clsx'
import type React from 'react'
import { forwardRef, memo, useCallback } from 'react'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

interface ToggleStyleProps {
  checked: boolean
  disabled: boolean
  className?: string
}

const getToggleButtonStyles = ({
  checked,
  disabled,
  className,
}: ToggleStyleProps) => {
  return {
    button: cn(
      // Base styles
      'relative inline-flex items-center rounded-full transition-all duration-200 ease-in-out ring-0',
      'focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 focus-visible:shadow-[0_0_4px_rgba(38,61,139,0.4)]',
      'h-8 w-16',

      // Background color - 조건부 문자열 반환
      disabled
        ? checked
          ? 'bg-blue-disable'
          : 'bg-blue-disable border-black-200 border'
        : checked
          ? 'bg-blue-primary'
          : 'border-black-200 bg-blue-disable border',

      // Hover styles - 조건부 객체 사용
      {
        'hover:bg-[#416AD7]': checked && !disabled,
        'hover:border-black-400 hover:bg-black-100 hover:border':
          !checked && !disabled,
      },

      // Interactive styles - 조건부 객체 사용
      {
        'cursor-not-allowed': disabled,
        'active:bg-[#1F45AA]': checked && !disabled,
        'active:border-black-600 active:bg-black-200 active:border':
          !checked && !disabled,
      },

      className
    ),

    thumb: cn(
      // Base thumb styles
      'inline-block rounded-full transform transition-transform duration-200 ease-in-out',
      'h-6 w-6 bg-white ring-0',

      // Position and color - 조건부 문자열
      checked ? 'translate-x-9' : 'translate-x-1 shadow-md',
      disabled ? 'shadow-none' : ''
    ),
  }
}

interface ToggleButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked: boolean
  onChange: (checked: boolean) => void
}

const ToggleButtonComponent = forwardRef<HTMLButtonElement, ToggleButtonProps>(
  ({ checked, onChange, disabled = false, className, ...props }, ref) => {
    const handleToggle = useCallback(() => {
      if (disabled) return
      onChange(!checked)
    }, [checked, disabled, onChange])

    const styles = getToggleButtonStyles({ checked, disabled, className })

    return (
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-disabled={disabled}
        onClick={handleToggle}
        disabled={disabled}
        className={styles.button}
        {...props}
      >
        <span className={styles.thumb} aria-hidden="true" />
      </button>
    )
  }
)

ToggleButtonComponent.displayName = 'ToggleButton'

export const ToggleButton = memo(ToggleButtonComponent)
