'use client'

import type React from 'react'
import { forwardRef, useState } from 'react'
import { cn } from '../utils/cn'

export interface RadioProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

const Radio = forwardRef<HTMLInputElement, RadioProps>(
  (
    { className, label, disabled = false, checked, onChange, ...props },
    ref
  ) => {
    const [isHovered, setIsHovered] = useState(false)
    const [isFocused, setIsFocused] = useState(false)
    const [isPressed, setIsPressed] = useState(false)

    const handleMouseEnter = () => !disabled && setIsHovered(true)
    const handleMouseLeave = () => {
      setIsHovered(false)
      setIsPressed(false)
    }
    const handleMouseDown = () => !disabled && setIsPressed(true)
    const handleMouseUp = () => setIsPressed(false)
    const handleFocus = () => !disabled && setIsFocused(true)
    const handleBlur = () => setIsFocused(false)

    const getRadioStyles = () => {
      const baseStyles =
        'h-4 w-4 rounded-full bg-blue-primary transition-all duration-150 ease-in-out'

      // 1. disabled 상태 (우선순위 최고)
      if (disabled) {
        return cn(baseStyles, 'border border-black-200 bg-blue-disable')
      }

      // 2. pressed 상태 (두 번째 우선순위)
      if (isPressed) {
        return cn(
          baseStyles,
          checked ? 'bg-[#1F45AA]' : 'border border-[#1F45AA] bg-[#B5D5FF]'
        )
      }

      // 3. focused 상태 (세 번째 우선순위)
      if (isFocused) {
        return cn(
          baseStyles,
          'drop-shadow-md',
          checked
            ? 'bg-[#84B1FF] border border-[#416AD7]'
            : 'bg-white border border-[#416AD7]'
        )
      }

      // 4. hovered 상태 (네 번째 우선순위)
      if (isHovered) {
        return cn(
          baseStyles,
          checked ? 'bg-[#416AD7]' : 'border border-[#416AD7] bg-[#F2F7FF]'
        )
      }

      // 5. default 상태 (기본)
      return cn(
        baseStyles,
        checked ? 'bg-blue-primary' : 'bg-white border border-black-200'
      )
    }

    const getDotStyles = () => {
      const baseStyles =
        'absolute h-2 w-2 rounded-full transition-transform duration-150 ease-in-out'

      if (disabled) {
        return cn(baseStyles, checked ? 'bg-white' : '')
      }

      return cn(baseStyles, checked ? 'bg-white' : 'bg-transparent')
    }

    return (
      <label
        className={cn(
          'inline-flex cursor-pointer select-none items-center gap-1',
          disabled && 'cursor-not-allowed',
          className
        )}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
      >
        <div className="relative flex items-center justify-center">
          <input
            type="radio"
            className="sr-only"
            disabled={disabled}
            ref={ref}
            checked={checked}
            onChange={onChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            {...props}
          />

          {/* 라디오 버튼 */}
          <div className={getRadioStyles()} />

          {/* 내부 점 */}
          <div className={getDotStyles()} />
        </div>

        {/* 라벨 */}
        {label && (
          <span className="caption1 text-text-normal select-none">{label}</span>
        )}
      </label>
    )
  }
)

Radio.displayName = 'Radio'

export { Radio }
