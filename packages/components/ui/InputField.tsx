'use client'

import clsx from 'clsx'
import React, { useState } from 'react'
import { InputType } from 'zlib'
import { HelperLabel, Icon } from '../../components'

interface InputFieldProps {
  type?: 'simple' | 'number' | 'search' | 'password' | 'phone'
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
  helperText,
  disabled,
  readOnly,
  isError,
  isSuccess,
  className,
}: InputFieldProps) => {
  const [isFocused, setIsFocused] = useState(false)
  const [isPasswordVisible, setIsPasswordVisible] = useState(
    type !== 'password',
  )

  const getInputType = (type: InputType, isPasswordVisible: boolean) => {
    if (type === 'password') return isPasswordVisible ? 'text' : 'password'
    if (type === 'number') return 'number'
    return 'text'
  }

  const formatPhone = (phone: string): string => {
    const raw = phone.replace(/\D/g, '').slice(0, 11)
    // 전화번호가 11자리면 3-4-4 포맷, 그 외에는 3-? 포맷으로 처리
    if (raw.length === 11) {
      return raw.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
    }
    // 부분 입력일 때
    return raw.replace(/^(\d{3})(\d{0,4})(\d{0,4})$/, (_, p1, p2, p3) =>
      [p1, p2, p3].filter(Boolean).join('-'),
    )
  }

  const displayedValue =
    type === 'phone' ? formatPhone(String(value ?? '')) : (value ?? '')

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (type === 'phone') {
      // 입력값에서 숫자만 추출하고 최대 11자리로 제한
      const rawValue = e.target.value.replace(/\D/g, '').slice(0, 11)
      // 만약 onChange prop이 있다면, 원본 숫자 문자열(rawValue)을 전달하도록 합시다.
      if (onChange) {
        // React의 SyntheticEvent는 직접 수정하기 어려우므로, 간단하게 객체 형태로 전달하는 방식도 고려할 수 있습니다.
        // 여기서는 e.target.value 대신 rawValue로 덮어써서 전달합니다.
        const syntheticEvent = {
          ...e,
          target: {
            ...e.target,
            value: rawValue,
          },
        } as React.ChangeEvent<HTMLInputElement>
        onChange(syntheticEvent)
      }
      return
    }
    if (onChange) onChange(e)
  }

  const style = disabled
    ? {
        bg: 'bg-black-100',
        txtColor: 'text-text-disable',
      }
    : readOnly
      ? {
          bg: 'bg-black-50',
          txtColor: 'text-text-normal',
        }
      : {
          bg: 'bg-blue-secondary',
          txtColor: 'text-text-alternative',
        }

  return (
    <div
      className={clsx('flex w-full max-w-[30rem] flex-col gap-2', className)}
    >
      <div
        className={clsx(
          'flex h-[3.125rem] flex-row items-center gap-1 rounded-md px-[1.12rem] py-3',
          'w-auto max-w-full sm:w-full', // 반응형 적용
          style.bg,
          isError && !disabled && 'border-status-error rounded-md border',
          isSuccess && !disabled && 'border-status-success border',
        )}
      >
        {type === 'search' && (
          <Icon
            id="search"
            width={16}
            height={16}
            className={clsx(
              disabled && 'text-black-800',
              isFocused ? 'text-blue-primary' : 'text-black-600',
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
          placeholder={placeholder}
          name={name}
          defaultValue={defaultValue}
          className={clsx(
            'body2 text-normal w-full bg-transparent outline-none',
            style.txtColor,
          )}
          readOnly={readOnly}
        />
        {suffix && <p className="text-black-400">{suffix}</p>}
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
            isError && 'text-status-error',
            isSuccess && 'text-status-success',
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
