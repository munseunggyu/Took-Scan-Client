'use client'

import clsx from 'clsx'
import React, { useState } from 'react'
import type { InputType } from 'zlib'
import { HelperLabel, Icon } from '../../components'

interface InputFieldProps {
  type?: 'simple' | 'number' | 'search' | 'password' | 'phone' | 'authcode'
  value?: string | number | undefined
  defaultValue?: string | number | undefined
  inputRef?: React.RefObject<HTMLInputElement | null>
  name?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  suffix?: string
  placeholder?: string
  helperText?: string
  disabled?: boolean
  isError?: boolean
  isSuccess?: boolean
  readOnly?: boolean
  className?: string
  suffixColor?: string
}

export const InputField = ({
  type = 'simple',
  value,
  defaultValue,
  inputRef,
  name,
  onChange,
  suffix,
  placeholder,
  disabled,
  readOnly,
  helperText,
  isError,
  isSuccess,
  className,
  suffixColor,
}: InputFieldProps) => {
  const [isFocused, setIsFocused] = useState(false)
  const [isPasswordVisible, setIsPasswordVisible] = useState(
    type !== 'password'
  )

  const getInputType = (type: InputType, isPasswordVisible: boolean) => {
    if (type === 'password') return isPasswordVisible ? 'text' : 'password'
    if (type === 'number' || type === 'authcode') return 'text'
    return 'text'
  }

  const formatPhone = (phone: string): string => {
    const raw = phone.replace(/\D/g, '').slice(0, 11)
    if (raw.length === 11) {
      return raw.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
    }
    return raw.replace(/^(\d{3})(\d{0,4})(\d{0,4})$/, (_, p1, p2, p3) =>
      [p1, p2, p3].filter(Boolean).join('-')
    )
  }

  // authcode 전용 formatting (그냥 자리수 제한)
  const formatAuthcode = (code: string): string => {
    return code.replace(/\D/g, '').slice(0, 6)
  }

  const displayedValue = (() => {
    if (type === 'phone') {
      return formatPhone(String(value ?? ''))
    }
    if (type === 'authcode') {
      return formatAuthcode(String(value ?? ''))
    }
    return value ?? ''
  })()

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (type === 'phone') {
      const rawValue = e.target.value.replace(/\D/g, '').slice(0, 11)
      if (onChange) {
        const syntheticEvent = {
          ...e,
          target: { ...e.target, value: rawValue },
        } as React.ChangeEvent<HTMLInputElement>
        onChange(syntheticEvent)
      }
      return
    }

    if (type === 'authcode') {
      const rawValue = e.target.value.replace(/\D/g, '').slice(0, 6)
      if (onChange) {
        const syntheticEvent = {
          ...e,
          target: { ...e.target, value: rawValue },
        } as React.ChangeEvent<HTMLInputElement>
        onChange(syntheticEvent)
      }
      return
    }

    if (onChange) onChange(e)
  }

  const style = disabled
    ? { bg: 'bg-black-100', txtColor: 'text-text-disable' }
    : readOnly
      ? { bg: 'bg-black-50', txtColor: 'text-text-normal' }
      : { bg: 'bg-blue-secondary', txtColor: 'text-text-alternative' }

  return (
    <div
      className={clsx('flex w-full max-w-[30rem] flex-col gap-2', className)}
    >
      <div
        className={clsx(
          'flex h-[3.125rem] items-center gap-1 rounded-md px-[1.12rem] py-3',
          'w-auto max-w-full sm:w-full',
          style.bg,
          isError && !disabled && 'border-status-error border',
          isSuccess && !disabled && 'border-status-success border'
        )}
      >
        {type === 'search' && (
          <Icon
            id="search"
            width={16}
            height={16}
            className={clsx(
              disabled
                ? 'text-black-800'
                : isFocused
                  ? 'text-blue-primary'
                  : 'text-black-600'
            )}
          />
        )}
        <input
          ref={inputRef}
          value={displayedValue}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={handleOnChange}
          disabled={disabled}
          type={getInputType(type, isPasswordVisible)}
          inputMode={type === 'authcode' ? 'numeric' : undefined}
          placeholder={placeholder}
          name={name}
          defaultValue={defaultValue}
          className={clsx(
            'body2 text-normal w-full bg-transparent outline-none',
            style.txtColor
          )}
          readOnly={readOnly}
        />
        {suffix && (
          <p
            className={clsx(
              suffixColor ? suffixColor : 'text-black-400',
              'caption1'
            )}
          >
            {suffix}
          </p>
        )}
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
            aria-label={isPasswordVisible ? '비밀번호 숨기기' : '비밀번호 표시'}
            aria-pressed={isPasswordVisible}
          >
            <Icon
              id={isPasswordVisible ? 'openEyes' : 'closeEyes'}
              width={24}
              height={24}
              className="text-black-800"
              aria-hidden="true"
            />
          </button>
        )}
      </div>
      {helperText && (
        <span
          className={clsx(
            'text-[0.75rem]',
            isError
              ? 'text-status-error'
              : isSuccess
                ? 'text-status-success'
                : ''
          )}
        >
          <HelperLabel
            size="sm"
            type={isError ? 'error' : isSuccess ? 'success' : 'default'}
          >
            {helperText}
          </HelperLabel>
        </span>
      )}
    </div>
  )
}
