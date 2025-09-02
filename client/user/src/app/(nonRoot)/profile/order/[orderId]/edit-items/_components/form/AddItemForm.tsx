'use client'

import { useEstimatedOrderPrice } from '@/api'
import { OcrCard, ReStoreOpton } from '@/components/Order/form'
import type { Document, RecoveryOption } from '@/types'
import { InputField } from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import { useRouter } from 'next/navigation'
import { Controller, useForm } from 'react-hook-form'
import { ActionButtons } from '../../../../_components/ActionButtons'

interface AddItemFormValues {
  id?: string
  name: string
  page: number
  recovery_option: RecoveryOption
  is_ocr_enabled: boolean
}

interface AddItemFormProps {
  onAddItem: (data: AddItemFormValues) => void
  defaultValues?: Document
}

const AddItemForm = ({ onAddItem, defaultValues }: AddItemFormProps) => {
  const router = useRouter()
  const { showToast } = useToast()

  const {
    control,
    watch,
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<Document>({ mode: 'onChange', defaultValues })

  const name = watch('name')
  const page = watch('page') || 0
  const recoveryOption = watch('recovery_option')
  const isOcrEnabled = watch('is_ocr_enabled')

  // estimate API를 사용하여 가격 계산
  const { data: estimatedPrice } = useEstimatedOrderPrice({
    documents: [
      {
        name,
        page_count: page,
        recovery_option: recoveryOption,
        is_ocr_enabled: isOcrEnabled || false,
        is_checked: true,
      },
    ],
    is_one_day_scan: false,
  })

  const estimatedDocument = estimatedPrice?.data?.documents?.[0]
  const totalPrice = estimatedDocument ? estimatedDocument.document_price : 0

  const onSubmit = handleSubmit((data) => {
    onAddItem(data)
    showToast(`${data.name} 책을 담았어요`, 'default')
  })

  return (
    <div className="mx-auto max-w-3xl bg-white pb-[48px]">
      <div className="mx-4 mt-8">
        <div className="mb-4 px-2 pb-4">
          <h1 className="text-text-normal title1">
            주문서를 <br />
            작성해 주세요
          </h1>
          <span className="body2 text-text-alternative">
            PDF로 변환할 책 정보를 입력해주세요.
          </span>
        </div>
      </div>

      <form onSubmit={onSubmit} className="px-2 pb-20">
        <div>
          <div className="mx-4">
            <div className="mb-2">
              <label htmlFor="name" className="text-text-normal h3">
                책 제목
              </label>
              <p className="caption1 text-text-alternative">
                PDF로 스캔하려는 책 제목을 입력해주세요.
              </p>
            </div>
            <InputField
              id="name"
              {...register('name', {
                required: '2글자 이상 입력해야 해요.',
                pattern: {
                  value: /^(?=[^ㄱ-ㅎㅏ-ㅣ]*$)[a-zA-Z가-힣0-9 ]+$/,
                  message: '완성된 한글, 영문자, 숫자만 입력해야 해요.',
                },
                setValueAs: (v) => v.trim(),
              })}
              minLength={2}
              maxLength={20}
              suffix={`${name?.length || 0}/20`}
              className="mb-[14px] max-w-full"
              placeholder="2글자 이상 입력, 특수문자 불가"
              error={!!errors.name}
              errorMessage={errors.name?.message}
            />

            <div className="mb-2">
              <label htmlFor="page" className="text-text-normal h3">
                페이지 수
              </label>
              <p className="caption1 text-text-alternative">
                스캔하는 책의 총 페이지 수를 입력해주세요.
              </p>
            </div>

            <Controller
              name="page"
              control={control}
              rules={{
                required: true,
                min: { value: 1, message: '1페이지 이상 주문할 수 있어요.' },
                max: {
                  value: 10000,
                  message: '10,000페이지 이하만 주문할 수 있어요.',
                },
              }}
              render={({ field: { onChange, ...field } }) => (
                <InputField
                  {...field}
                  id="page"
                  type="number"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  min={1}
                  max={10000}
                  placeholder="10,000페이지 까지 신청 가능"
                  className="mb-[14px] max-w-full"
                  suffix={`${page.toLocaleString()}/10,000`}
                  error={!!errors.page}
                  errorMessage={errors.page?.message}
                  onChange={(e) => {
                    let inputValue = e.target.value.replace(/[^\d]/g, '')

                    if (inputValue === '') {
                      onChange('')
                      return
                    }

                    const num = Number.parseInt(inputValue)
                    if (num > 10000) {
                      inputValue = '10000'
                    } else if (num < 1 && inputValue !== '') {
                      inputValue = '1'
                    }

                    onChange(inputValue)
                  }}
                />
              )}
            />

            <Controller
              name="recovery_option"
              control={control}
              rules={{ required: '복원 옵션을 선택해주세요.' }}
              render={({ field: { onChange, value } }) => (
                <ReStoreOpton value={value} onChange={onChange} pages={page} />
              )}
            />

            <div className="mb-2">
              <Controller
                name="is_ocr_enabled"
                control={control}
                render={({ field: { value, onChange } }) => (
                  <OcrCard
                    isOcrEnabled={value}
                    setIsOcrEnabled={onChange}
                    price={estimatedDocument?.estimated_ocr_price || 0}
                  />
                )}
              />
            </div>
          </div>

          <ActionButtons
            onCancel={router.back}
            disabled={!isValid}
            cancelText="취소"
            confirmText={`${totalPrice.toLocaleString()}원 담기`}
          />
        </div>
      </form>
    </div>
  )
}

export default AddItemForm
