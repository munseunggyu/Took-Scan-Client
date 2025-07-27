'use client'

import { InputField } from '@tookscan/components'
import { Controller, useFormContext } from 'react-hook-form'

export function EmailInput() {
  const { control } = useFormContext()

  return (
    <Controller
      control={control}
      name="email"
      rules={{
        required: true,
        pattern: {
          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          message: '이메일 주소를 정확하게 입력해주세요.',
        },
      }}
      render={({ field, fieldState }) => (
        <div>
          <label className="btn1 text-text-normal">이메일</label>
          <p className="caption1 text-text-alternative mb-2">
            PDF를 받을 이메일 주소에요.
          </p>
          <InputField
            {...field}
            placeholder="이메일 주소 입력"
            autoComplete="email"
            required
            readOnly
            className="mb-2 max-w-full"
            error={!!fieldState.error}
            errorMessage={fieldState.error?.message}
          />
        </div>
      )}
    />
  )
}
