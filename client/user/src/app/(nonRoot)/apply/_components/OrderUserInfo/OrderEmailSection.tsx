'use client'

import { InputField } from '@tookscan/components'
import { validateEmail } from '@tookscan/utils'
import { useFormContext } from 'react-hook-form'
import { OrderFieldTitle } from '.'

interface Props {
  originEmail?: string
  isEditing: boolean
  toggleEditing: (value: boolean) => void
  fieldName: string
}

export function OrderEmailSection({
  fieldName,
  isEditing,
  toggleEditing,
}: Props) {
  const { watch, register } = useFormContext()
  const email = watch(fieldName)

  const isEmailValid = validateEmail(email || '')
  const handleEdit = () => {
    toggleEditing(true)
  }

  return (
    <div className="space-y-2">
      <OrderFieldTitle
        title="이메일"
        description="PDF를 받을 이메일 주소에요."
        editable={!isEditing}
        onEdit={handleEdit}
      />

      <div className="flex w-full flex-col gap-2">
        <div className="flex flex-col gap-2">
          <InputField
            {...register(fieldName, {
              required: '이메일을 입력해주세요.',
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: '이메일 주소를 정확하게 입력해주세요.',
              },
            })}
            type="email"
            placeholder="email@example.com"
            readOnly={!isEditing}
            className="max-w-full"
          />
          {!isEmailValid && email && (
            <div className="text-error caption1">
              이메일 주소를 정확하게 입력해주세요
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
