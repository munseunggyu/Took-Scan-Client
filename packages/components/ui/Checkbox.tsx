'use client'

import type React from 'react'
import { forwardRef, useEffect, useRef } from 'react'
import { cn } from '../utils/cn'
import { Icon } from './Icon'

interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  indeterminate?: boolean
  children?: React.ReactNode
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ indeterminate = false, children, ...props }, ref) => {
    const internalRef = useRef<HTMLInputElement>(null)
    const checkboxRef =
      (ref as React.RefObject<HTMLInputElement>) || internalRef

    useEffect(() => {
      if (checkboxRef.current) {
        checkboxRef.current.indeterminate = indeterminate
      }
    }, [indeterminate, checkboxRef])

    const isChecked = props.checked || false
    const isDisabled = props.disabled || false
    const isSelected = isChecked || indeterminate

    return (
      <label
        className={cn(
          'flex cursor-pointer select-none items-center gap-2 transition-all duration-200 ease-in-out',
          isDisabled && 'cursor-not-allowed'
        )}
      >
        <div className="relative flex flex-shrink-0 items-center">
          <input
            ref={checkboxRef}
            type="checkbox"
            className="sr-only pointer-events-none absolute -left-[9999px] opacity-0"
            {...props}
          />

          {/* Custom checkbox */}
          <div
            className={cn(
              'relative flex h-4 w-4 items-center justify-center rounded',
              'transition-all duration-200 ease-in-out',
              'focus-within:border-[#416AD7] focus-within:shadow-[0px_0px_4px_0px_rgba(38,61,139,0.4)]',

              {
                // 기본 상태 (unchecked)
                'border-black-400 border bg-white': !isSelected,

                // 선택된 상태 (checked 또는 indeterminate)
                'bg-blue-primary': isSelected,

                // 호버 상태
                'hover:border-[#416AD7] hover:bg-[#F2F7FF]':
                  !isDisabled && !isSelected,
                'hover:bg-[#416AD7]': !isDisabled && isSelected,

                // 활성/누름 상태
                'active:border-[#1F45AA] active:bg-[#B5D5FF]':
                  !isDisabled && !isSelected,
                'active:bg-[#1F45AA]': !isDisabled && isSelected,

                // 포커스 상태
                'focus-within:bg-[#84B1FF]': isSelected,

                // 비활성화 상태
                'border-black-400 bg-blue-disable border':
                  isDisabled && !isSelected,
                'bg-blue-disable': isDisabled && isSelected,
              }
            )}
          >
            {/* Check icon */}
            <Icon
              id="check"
              width={14}
              height={14}
              className={cn(
                'absolute text-white transition-opacity duration-200 ease-in-out',
                {
                  'opacity-100': isChecked && !indeterminate,
                  'opacity-0': !isChecked || indeterminate,
                  'text-black-300': isDisabled,
                }
              )}
            />

            {/* Partial/indeterminate icon */}
            <Icon
              id="minus"
              width={14}
              height={14}
              className={cn(
                'absolute text-white transition-opacity duration-200 ease-in-out',
                {
                  'opacity-100': indeterminate,
                  'opacity-0': !indeterminate,
                  'text-black-300': isDisabled,
                }
              )}
            />
          </div>
        </div>
        {/* children을 input 옆에 표시 */}
        {children && <span className="flex items-center">{children}</span>}
      </label>
    )
  }
)
