/* eslint-disable max-lines */
'use client'

import type { Document, RecoveryOption } from '@/types'
import { Checkbox, InputField } from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import {
  PRICE_PER_PAGE,
  PRICE_PRE_OCR_PRICE,
  RESTORE_OPTIONS,
} from '@tookscan/utils'
import clsx from 'clsx'
import { useRouter } from 'next/navigation'
import { Controller, useForm } from 'react-hook-form'
import { ActionButtons } from '../../../../_components/ActionButtons'

const getRecoveryIcons = (checked: boolean) => ({
  DISCARD: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="41"
      height="41"
      fill="none"
      viewBox="0 0 41 41"
    >
      <path
        fill={checked ? '#9EC8FF' : '#ADB3BE'}
        d="M39.614.873c.35 0 .632.283.632.632v.274a.83.83 0 0 1-.831.831.475.475 0 0 0-.47.409l-4.958 34.927c-.275 1.68-1.912 2.927-3.84 2.927H10.343c-1.929 0-3.565-1.247-3.84-2.927L1.546 3.018a.474.474 0 0 0-.47-.408.83.83 0 0 1-.83-.83v-.275c0-.349.283-.632.632-.632zm-28.45 4.302a1.576 1.576 0 0 0-1.427 1.691L12.031 35.4c.07.857.819 1.49 1.675 1.413a1.575 1.575 0 0 0 1.426-1.692L12.839 6.587a1.54 1.54 0 0 0-1.676-1.412m18.184 0a1.54 1.54 0 0 0-1.675 1.412L25.38 35.12a1.575 1.575 0 0 0 1.426 1.691A1.54 1.54 0 0 0 28.48 35.4l2.293-28.534a1.575 1.575 0 0 0-1.425-1.691m-9.091-.033c-.86 0-1.556.697-1.556 1.556v28.35a1.555 1.555 0 1 0 3.113 0V6.698c0-.86-.698-1.556-1.557-1.556"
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

  const recoveryPrice =
    RESTORE_OPTIONS.find((option) => option.type === recoveryOption)?.price || 0

  const onSubmit = (data: AddItemFormValues) => {
    onAddItem(data)
    showToast(`${data.name} 책을 담았어요`, 'default')
  }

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

      <form onSubmit={handleSubmit(onSubmit)} className="px-2 pb-20">
        <div>
          <div className="mx-4">
            <div className="mb-2">
              <label htmlFor="name" className="text-text-normal h3">
                책 이름
              </label>
              <p className="caption1 text-text-alternative">
                PDF로 변환하려는 책 이름을 입력해주세요.
              </p>
            </div>
            <InputField
              id="name"
              {...register('name', {
                required: '1글자 이상 입력해야 해요.',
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
                신청하는 책의 총 페이지 수를 입력해주세요.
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
                PDF로 변환한 후 책은 어떻게 받을지 선택해주세요.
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
                          'flex w-full cursor-pointer flex-col justify-between rounded-lg border px-3 pb-2 pt-3 transition-all',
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
              *스프링으로 묶어서 받을 경우, 스프링 재단 비용이 발생해요.
            </p>

            <div className="mb-2 flex items-center gap-[6px] rounded-[100px] bg-[rgba(123,0,255,0.10)] p-1">
              <div className="bg-other rounded-[100px] px-2 py-[2px]">
                <p className="text-xs font-semibold text-white">EVENT</p>
              </div>
              <p className="btn1 text-other">지금만 무료! ~25.12.31 까지</p>
            </div>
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
                페이지당 5원 추가 시 텍스트를 CTRL+F로 검색할 수 있어요
              </p>
            </div>
          </div>

          <ActionButtons
            onCancel={router.back}
            disabled={!isValid}
            cancelText="취소"
            confirmText={`${(page * PRICE_PER_PAGE + recoveryPrice + page * PRICE_PRE_OCR_PRICE).toLocaleString()}원 담기`}
          />
        </div>
      </form>
    </div>
  )
}

export default AddItemForm
