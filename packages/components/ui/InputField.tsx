'use client'

import type { ClassValue } from 'clsx'
import clsx from 'clsx'
import type React from 'react'
import { forwardRef, useState } from 'react'
import { twMerge } from 'tailwind-merge'
import { Icon } from './Icon'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
  errorMessage?: string
  success?: boolean
  successMessage?: string
  helperText?: string
  suffix?: React.ReactNode
  suffixColor?: string | 'auto'
  label?: string
  labelDescription?: string
  required?: boolean
}

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      error = false,
      errorMessage,
      success = false,
      successMessage,
      helperText,
      suffix,
      suffixColor = 'auto',
      label,
      labelDescription,
      className,
      disabled,
      readOnly,
      type = 'text',
      onFocus,
      onBlur,
      required,
      ...rest
    },
    ref
  ) => {
    const [focused, setFocused] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    const inputType = type === 'password' && showPassword ? 'text' : type

    const getInputStyles = () => {
      return cn(
        'placeholder-text-assistive body2 w-full appearance-none rounded-md border px-4 py-[14px] outline-none transition-all duration-200 md:rounded-lg md:px-[18px] md:py-3',
        {
          'cursor-not-allowed border-black-200 bg-blue-disable text-black-300':
            disabled,
          'cursor-default border-black-200 bg-black-50 text-text-normal':
            readOnly && !disabled,
          'border-error bg-white text-text-normal': error && !disabled,
          'border-blue-primary text-text-normal caret-blue-primary bg-blue-50':
            focused && !error && !disabled,
          'border-black-200 bg-white':
            !focused && !error && !disabled && !readOnly,
          'pr-10': suffix || type === 'password',
        }
      )
    }

    const getSuffixStyles = (hasValue: boolean) => {
      if (suffixColor && suffixColor !== 'auto') {
        return cn(
          'body2 absolute right-4 top-1/2 -translate-y-1/2 transform md:right-[18px]',
          suffixColor
        )
      }

      return cn(
        'body2 absolute right-4 top-1/2 -translate-y-1/2 transform md:right-[18px]',
        {
          'text-text-alternative': (hasValue && !focused) || readOnly,
          'text-text-assistive':
            !hasValue || (hasValue && focused && !readOnly),
        }
      )
    }

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setFocused(true)
      onFocus?.(e)
    }

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setFocused(false)
      onBlur?.(e)
    }

    return (
      <div className={cn('w-full', className)}>
        {label && (
          <div className="mb-1">
            <div className="flex items-center gap-[2px]">
              <label htmlFor={rest.id} className="text-text-normal btn1">
                {label}
              </label>
              {required && <span className="text-blue-primary btn1">*</span>}
            </div>
            {labelDescription && (
              <p className="text-text-alternative caption1 mt-[2px]">
                {labelDescription}
              </p>
            )}
          </div>
        )}

        <div className="relative">
          <input
            {...rest}
            ref={ref}
            type={inputType}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            onFocus={handleFocus}
            onBlur={handleBlur}
            className={getInputStyles()}
            aria-invalid={error}
          />

          {/* Password toggle button */}
          {type === 'password' && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              disabled={disabled}
              className="absolute right-4 top-1/2 -translate-y-1/2 md:right-[18px]"
              aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
              tabIndex={-1}
            >
              {showPassword ? (
                <>
                  <Icon
                    id="openEyes"
                    width={20}
                    height={20}
                    aria-hidden="true"
                    className="hidden md:block"
                  />
                  <Icon
                    id="openEyes"
                    width={16}
                    height={16}
                    aria-hidden="true"
                    className="block md:hidden"
                  />
                </>
              ) : (
                <>
                  <Icon
                    id="closeEyes"
                    width={20}
                    height={20}
                    aria-hidden="true"
                    className="hidden md:block"
                  />
                  <Icon
                    id="closeEyes"
                    width={16}
                    height={16}
                    aria-hidden="true"
                    className="block md:hidden"
                  />
                </>
              )}
            </button>
          )}

          {/* Suffix */}
          {suffix && type !== 'password' && (
            <div
              className={getSuffixStyles(!!rest.value || !!rest.defaultValue)}
            >
              {suffix}
            </div>
          )}
        </div>

        {/* 우선순위: Error > Success > Helper Text */}
        {/* Error message - 최우선 */}
        {error && errorMessage && (
          <p className="caption1 text-error mt-1 px-1 py-[2px]">
            {errorMessage}
          </p>
        )}

        {/* Success message - 에러가 없을 때만 표시 */}
        {!error && success && successMessage && (
          <p className="caption1 text-blue-primary mt-1 px-1 py-[2px]">
            {successMessage}
          </p>
        )}

        {/* Helper text - 에러도 성공도 없을 때만 표시 */}
        {!error && !success && helperText && (
          <p className="caption1 text-text-alternative mt-1 px-1 py-[2px]">
            {helperText}
          </p>
        )}
      </div>
    )
  }
)
