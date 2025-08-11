/* eslint-disable max-lines */
'use client'

import { useEstimatedOrderPrice } from '@/api'
import { OcrEventBadge } from '@/components/Event'
import type { Document, RecoveryOption } from '@/types'
import { Checkbox, InputField } from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import { RESTORE_OPTIONS } from '@tookscan/utils'
import clsx from 'clsx'
import { useRouter } from 'next/navigation'
import { Controller, useForm } from 'react-hook-form'
import { ActionButtons } from '../../../../_components/ActionButtons'

const getRecoveryIcons = (checked: boolean) => ({
  DISCARD: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="35"
      height="40"
      viewBox="0 0 35 40"
      fill="none"
    >
      <path
        d="M0.333344 10H34.3333V38C34.3333 39.1046 33.4379 40 32.3333 40H2.33334C1.22877 40 0.333344 39.1046 0.333344 38V10Z"
        fill={checked ? '#9EC8FF' : '#DEE1E5'}
      />
      <path
        d="M6.73619 0.853077C7.11045 0.318423 7.72203 0 8.37465 0H32.3333C33.4379 0 34.3333 0.895431 34.3333 2V10H0.333344L6.73619 0.853077Z"
        fill={checked ? '#9EC8FF' : '#DEE1E5'}
      />
      <path
        d="M23.5736 16.1016H30.0951V17.7969H25.6244V20.2031H29.6644V21.8916H25.6244V26H23.5736V16.1016Z"
        fill={checked ? '#5592FC' : '#BFC4CD'}
      />
      <path
        d="M14.7435 26V24.2363H17.2249C17.863 24.2363 18.3939 24.1224 18.8177 23.8945C19.2415 23.6667 19.5606 23.318 19.7747 22.8486C19.9889 22.3747 20.096 21.7731 20.096 21.0439C20.096 20.3148 19.9889 19.7155 19.7747 19.2461C19.5651 18.7721 19.2484 18.4235 18.8246 18.2002C18.4007 17.9769 17.8721 17.8652 17.2386 17.8652H14.6956V16.1016H17.3412C18.3346 16.1016 19.1914 16.2998 19.9115 16.6963C20.6361 17.0882 21.1898 17.6556 21.5726 18.3984C21.96 19.1413 22.1537 20.0231 22.1537 21.0439C22.1537 22.0693 21.96 22.9535 21.5726 23.6963C21.1852 24.4391 20.627 25.0088 19.8978 25.4053C19.1732 25.8018 18.3119 26 17.3138 26H14.7435ZM15.8783 26H13.8275V16.1016H15.8783V26Z"
        fill={checked ? '#5592FC' : '#BFC4CD'}
      />
      <path
        d="M5.17319 16.1016H9.04233C9.78061 16.1016 10.4164 16.2428 10.9496 16.5254C11.4873 16.8034 11.8952 17.1953 12.1732 17.7012C12.4512 18.207 12.5902 18.7881 12.5902 19.4443C12.5902 20.1051 12.4466 20.6862 12.1595 21.1875C11.877 21.6842 11.4645 22.0739 10.9222 22.3564C10.3845 22.6344 9.74187 22.7734 8.99448 22.7734H6.5062V21.1191H8.67319C9.06967 21.1191 9.40235 21.0508 9.67123 20.9141C9.94467 20.7728 10.1475 20.5768 10.2796 20.3262C10.4118 20.0755 10.4779 19.7816 10.4779 19.4443C10.4779 19.1071 10.4118 18.8154 10.2796 18.5693C10.1475 18.3187 9.94467 18.1273 9.67123 17.9951C9.40235 17.8584 9.06739 17.79 8.66635 17.79H7.22397V26H5.17319V16.1016Z"
        fill={checked ? '#5592FC' : '#BFC4CD'}
      />
    </svg>
  ),
  RAW: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="51"
      height="51"
      fill="none"
      viewBox="0 0 51 51"
    >
      <path
        fill={checked ? '#9EC8FF' : '#000'}
        fillOpacity={checked ? '1' : '0.12'}
        d="M13.35 40.438a3.6 3.6 0 0 0 3.601 3.602h6.614v3.232a3.6 3.6 0 0 1-3.601 3.601H4.516a3.6 3.6 0 0 1-3.602-3.601v-26.13a3.6 3.6 0 0 1 3.602-3.601h8.834zM28.262 4.472A3.6 3.6 0 0 1 31.863.87h15.449a3.6 3.6 0 0 1 3.602 3.602V30.6a3.6 3.6 0 0 1-3.602 3.602h-16.89a2.16 2.16 0 0 1-2.16-2.162z"
      />
      <path
        fill={checked ? '#9EC8FF' : '#000'}
        fillOpacity={checked ? '1' : '0.24'}
        d="M27.095 32.012a3.6 3.6 0 0 0 3.601 3.601h6.55v3.322a3.6 3.6 0 0 1-3.602 3.602h-16.89a2.16 2.16 0 0 1-2.16-2.16v-27.57a3.6 3.6 0 0 1 3.601-3.602h8.9z"
      />
    </svg>
  ),
  SPRING: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="49"
      height="49"
      fill="none"
      viewBox="0 0 49 49"
    >
      <path
        fill={checked ? '#9EC8FF' : '#000'}
        fillOpacity={checked ? '1' : '0.12'}
        d="M.43 40.093c.292-.929.442-1.928 1.104-2.632.716-.758 1.55-1.05 2.488-.792 1.102.303 2.208.599 3.284 1.005 1.626.613 3.138 1.53 4.599 2.571 1.891 1.35 3.62 2.941 5.216 4.737.385.432.749.87.874 1.527.142.75-.175 1.802-.726 2.202-.33.239-.938.133-1.203-.222a21.75 21.75 0 0 0-6.729-5.931c-1.29-.734-2.626-1.362-3.968-1.956-.835-.371-1.714-.624-2.586-.862-.802-.22-1.586-.06-2.353.353M24.82 11.282c.312-.905.46-1.891 1.113-2.57.692-.72 1.495-1.077 2.427-.823.98.265 1.959.532 2.924.858 1.32.445 2.56 1.13 3.77 1.888 2.535 1.591 4.783 3.638 6.837 5.985.72.823.726 2.218.04 3.073-.429.536-1.06.534-1.483-.014-1.876-2.433-4.091-4.333-6.575-5.826a28.2 28.2 0 0 0-5.717-2.597c-.651-.215-1.313-.474-2.008-.335-.432.088-.855.232-1.327.363zM12.582 25.744c.341-.97.491-1.966 1.152-2.654.686-.714 1.479-1.052 2.4-.821.867.219 1.75.387 2.59.709 1.055.404 2.093.893 3.102 1.436a22.2 22.2 0 0 1 4.69 3.39 62 62 0 0 1 3.198 3.262c.782.85.665 2.428-.17 3.204-.314.292-.901.25-1.198-.096-.575-.665-1.13-1.357-1.723-1.998-1.14-1.232-2.41-2.26-3.746-3.174a25 25 0 0 0-5.304-2.774c-.955-.359-1.93-.648-2.908-.915-.67-.183-1.309.065-1.925.375-.025.012-.054.018-.157.054zM6.497 32.909c.388-1.259.657-2.542 1.793-3.178a2.56 2.56 0 0 1 1.936-.253q1.23.308 2.436.713c1.233.415 2.407 1.01 3.554 1.687a26.5 26.5 0 0 1 3.832 2.775c1.276 1.101 2.5 2.283 3.586 3.642.651.815.628 2.162-.022 2.972-.439.547-1.02.56-1.45.003a23.1 23.1 0 0 0-5.157-4.918c-1.33-.927-2.71-1.746-4.172-2.345a110 110 0 0 0-3.393-1.313c-.935-.347-1.863-.365-2.764.167-.04.024-.09.025-.18.05zM18.668 18.576c.402-1.108.579-2.231 1.428-2.941.71-.595 1.498-.738 2.31-.537 1.012.248 2.016.553 3.002.918 1.754.649 3.389 1.62 4.95 2.754 1.946 1.416 3.727 3.083 5.359 4.97.755.872.798 2.256.086 3.16-.413.523-1.015.525-1.427-.007a23.8 23.8 0 0 0-6.548-5.823 28.3 28.3 0 0 0-4.382-2.14c-.775-.302-1.57-.537-2.362-.774-.683-.203-1.352-.082-2 .222zM30.88 4.186c.299-.875.46-1.745.948-2.43.393-.552.905-.956 1.517-1.041.483-.067.992-.051 1.47.047a16.8 16.8 0 0 1 5.2 2.016 39 39 0 0 1 3.53 2.376c1.592 1.197 3.014 2.656 4.374 4.2.794.902.72 2.394.089 3.169-.379.466-1.006.512-1.437 0-.653-.78-1.284-1.6-2.008-2.278-1.02-.955-2.077-1.877-3.196-2.658a28 28 0 0 0-3.616-2.11c-1.121-.554-2.302-.944-3.462-1.383-.58-.22-1.168-.425-1.792-.4-.492.018-.955.146-1.396.397-.05.028-.104.044-.223.095z"
      />
      <path
        fill={checked ? '#9EC8FF' : '#000'}
        fillOpacity={checked ? '1' : '0.24'}
        d="M35.182 22.308c-.604-.588-1.156-1.136-1.718-1.67a27.8 27.8 0 0 0-4.328-3.359c-.26-.164-.538-.287-.787-.468a1.8 1.8 0 0 1-.447-.481c-.922-1.47-1.835-2.95-2.75-4.428-.025-.043-.036-.1-.061-.172.56-.338 1.14-.508 1.75-.409.694.113 1.377.303 1.996.714.49.325.86.798 1.176 1.339q2.082 3.577 4.163 7.157c.33.57.65 1.148 1.006 1.78zM16.788 43.889c-1.392-1.424-2.854-2.731-4.418-3.877-.61-.446-1.232-.881-1.878-1.245-.523-.294-.919-.686-1.25-1.248-.769-1.312-1.584-2.587-2.388-3.871-.14-.225-.116-.3.107-.41.844-.408 1.668-.292 2.52-.02.822.264 1.508.735 2.003 1.537.555.898 1.068 1.831 1.6 2.749l3.175 5.467q.265.459.529.918M31.103 4.627c.718-.408 1.423-.553 2.201-.35 1.106.288 2.083.766 2.727 1.936.385.699.793 1.381 1.193 2.069l3.85 6.613c.015.025.013.063.036.191-.208-.203-.367-.352-.52-.51-1.763-1.815-3.668-3.396-5.772-4.616-.601-.349-.975-.89-1.341-1.492-.778-1.275-1.57-2.54-2.374-3.844zM18.923 19.025c.377-.3.8-.42 1.226-.449.34-.023.689.04 1.024.117.813.183 1.605.469 2.172 1.22.396.525.724 1.123 1.065 1.702 1.01 1.723 2.012 3.454 3.018 5.182q.716 1.23 1.433 2.462c.02.033.022.078-.009.157q-.329-.324-.655-.652c-1.855-1.888-3.894-3.448-6.075-4.764-.218-.13-.383-.415-.536-.659-.87-1.388-1.728-2.785-2.59-4.18-.022-.036-.041-.074-.073-.135zM12.821 26.17c.726-.442 1.458-.558 2.232-.335.68.197 1.392.346 1.914.937.407.46.767.991 1.09 1.537 1.257 2.124 2.492 4.265 3.735 6.4q.45.773.894 1.55c.025.044.033.103.063.2-.073-.02-.125-.016-.151-.045a28 28 0 0 0-4.202-3.692c-.755-.539-1.548-1.006-2.319-1.517a1.2 1.2 0 0 1-.353-.352c-.966-1.547-1.923-3.103-2.902-4.684z"
      />
    </svg>
  ),
})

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
    <div className="mx-auto max-w-3xl bg-white pb-20">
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

            <div className="mb-2">
              <label htmlFor="recovery_option" className="text-text-normal h3">
                복원 옵션
              </label>
              <p className="caption1 text-text-alternative">
                스캔 완료 후 책을 어떤 형태로 돌려받을지 선택해 주세요.
              </p>
            </div>

            <Controller
              name="recovery_option"
              control={control}
              rules={{ required: '복원 옵션을 선택해주세요.' }}
              render={({ field: { onChange, value } }) => (
                <div className="mb-2 flex gap-2">
                  {RESTORE_OPTIONS.map((option) => {
                    const isChecked = value === option.type

                    return (
                      <div
                        key={option.type}
                        className={clsx(
                          'flex h-[124px] w-full cursor-pointer flex-col justify-between rounded-lg border px-3 pb-2 pt-3 transition-all',
                          { 'border-blue-primary bg-blue-secondary': isChecked }
                        )}
                        onClick={() => onChange(option.type)}
                      >
                        <div>
                          <h3
                            className={clsx('btn2', {
                              'text-blue-primary': isChecked,
                              'text-text-assistive': !isChecked,
                            })}
                          >
                            {option.label}
                          </h3>
                          <p
                            className={clsx('caption1', {
                              'text-blue-primary': isChecked,
                              'text-text-alternative': !isChecked,
                            })}
                          >
                            +{option.price.toLocaleString()}원
                          </p>
                        </div>
                        <div className="ml-auto">
                          {getRecoveryIcons(isChecked)[option.type]}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            />
            <p className="caption1 text-text-assistive mb-[66px]">
              *스프링 제본: 300p 기준, 이후 100p/1,000원
            </p>

            <OcrEventBadge className="mb-2" />
            <div>
              <Controller
                name="is_ocr_enabled"
                control={control}
                render={({ field: { value, onChange } }) => (
                  <label className="flex cursor-pointer items-center gap-2">
                    <Checkbox checked={value} onChange={onChange} />
                    <p className="text-text-normal btn1">
                      OCR 사용 (글자 인식 기능)
                    </p>
                  </label>
                )}
              />
              <p className="caption1 text-text-alternative ml-6">
                원하는 내용을 Ctrl+F로 검색해요 (1p/5원)
              </p>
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
