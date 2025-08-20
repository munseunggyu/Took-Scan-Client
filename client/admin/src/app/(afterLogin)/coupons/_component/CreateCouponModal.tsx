/* eslint-disable max-lines */
'use client'

import type { Coupon, CouponType } from '@/api/coupon'
import { usePostCoupon } from '@/api/coupon'
import { Dropdown } from '@/components'
import {
  AdminButton,
  CalendarInput,
  Checkbox,
  InputField,
  Radio,
} from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import dayjs from 'dayjs'
import { Controller, useForm } from 'react-hook-form'

export function generateRandomUppercase() {
  const length = Math.floor(Math.random() * 4) + 2 // 2~5 사이 길이
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  let result = ''

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length)
    result += chars[randomIndex]
  }

  return result
}

interface CouponFormData {
  name: string
  format: 'AUTO_GENERATED' | 'DEFINED'
  auto_generated_count: number
  auto_generated_tag: string
  defined_code: string
  defined_max_used_count: number
  type: CouponType
  discount_price: number
  discount_percent: number
  max_discount_price: number
  min_order_price: number
  start_date_time: string
  end_date_time: string
  max_used_per_user_count: number
  // UI 상태 관리용 필드들
  noDateLimit: boolean
  noUsageLimit: boolean
  hasMaxDiscount: boolean
  hasMinPurchase: boolean
  hasCountLimit: boolean
  hasTag: boolean
}

const COUPON_TYPE_OPTIONS: { value: CouponType; label: string }[] = [
  { value: 'PERCENTAGE', label: '퍼센트 할인' },
  { value: 'AMOUNT', label: '정액 할인' },
  { value: 'DELIVERY_PRICE_FREE', label: '무료 배송' },
  { value: 'OCR_FREE', label: 'OCR 무료' },
]

interface Props {
  onClose: () => void
}

export default function CreateCouponModal({ onClose }: Props) {
  const { showToast } = useToast()
  const { mutate: createCoupon, isPending } = usePostCoupon()

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { errors },
  } = useForm<CouponFormData>({
    defaultValues: {
      name: '',
      format: 'AUTO_GENERATED',
      auto_generated_count: 1,
      auto_generated_tag: '',
      defined_code: '',
      defined_max_used_count: 1,
      type: 'PERCENTAGE',
      discount_price: 0,
      discount_percent: 0,
      max_discount_price: 0,
      min_order_price: 0,
      start_date_time: '',
      end_date_time: '',
      max_used_per_user_count: 1,
      noDateLimit: false,
      noUsageLimit: false,
      hasMaxDiscount: false,
      hasMinPurchase: false,
      hasCountLimit: false,
      hasTag: false,
    },
  })

  const format = watch('format')
  const hasMaxDiscount = watch('hasMaxDiscount')
  const hasMinPurchase = watch('hasMinPurchase')
  const noDateLimit = watch('noDateLimit')
  const noUsageLimit = watch('noUsageLimit')
  const type = watch('type')
  const hasTag = watch('hasTag')

  // 폼 데이터를 API 타입으로 변환
  const transformFormDataToCoupon = (data: CouponFormData): Coupon => {
    // 날짜 형식 변환 함수
    const formatStartDate = (dateString: string) => {
      if (!dateString) return ''
      return `${dateString}T00:00:00`
    }

    const formatEndDate = (dateString: string) => {
      if (!dateString) return ''
      return `${dateString}T23:59:59`
    }

    return {
      name: data.name,
      format: data.format,
      auto_generated_count:
        data.format === 'AUTO_GENERATED' ? data.auto_generated_count : 0,
      auto_generated_tag: data.auto_generated_tag || generateRandomUppercase(),
      defined_code: data.defined_code || 'ABC12345',
      defined_max_used_count:
        data.format === 'DEFINED' && data.hasCountLimit
          ? data.defined_max_used_count
          : null,
      type: data.type,
      discount_price: data.type === 'AMOUNT' ? data.discount_price : 0,
      discount_percent:
        data.type === 'PERCENTAGE' ? data.discount_percent : 100,
      max_discount_price: data.hasMaxDiscount ? data.max_discount_price : null,
      min_order_price: data.hasMinPurchase ? data.min_order_price : null,
      start_date_time: data.noDateLimit
        ? ''
        : formatStartDate(data.start_date_time),
      end_date_time: data.noDateLimit ? '' : formatEndDate(data.end_date_time),
      max_used_per_user_count: data.noUsageLimit
        ? null
        : data.max_used_per_user_count,
    }
  }

  const onSubmit = async (data: CouponFormData) => {
    const couponData = transformFormDataToCoupon(data)
    createCoupon(couponData, {
      onSuccess: () => {
        showToast('쿠폰이 성공적으로 등록되었습니다.', 'success')
        onClose()
      },
      onError: (error) => {
        showToast(error.error?.message || '쿠폰 등록에 실패했습니다.', 'error')
      },
    })
  }

  const isFormValid =
    watch('name') &&
    watch('type') &&
    (format === 'AUTO_GENERATED' ||
      (format === 'DEFINED' && watch('defined_code'))) &&
    (noDateLimit || (watch('start_date_time') && watch('end_date_time'))) &&
    (noUsageLimit || watch('max_used_per_user_count') > 0)

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-[60rem] overflow-hidden rounded-md bg-white shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 헤더 */}
        <div className="flex items-center justify-between bg-black px-5 py-4 text-white">
          <h3 className="text-lg font-semibold">쿠폰 등록</h3>
          <button onClick={onClose} className="text-white hover:text-gray-300">
            ✕
          </button>
        </div>

        {/* 폼 */}
        <div className="max-h-[calc(90vh-120px)] overflow-y-auto p-5">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* 쿠폰명 */}
            <div className="flex items-center gap-4">
              <div className="flex min-w-[120px] items-center gap-1">
                <label className="btn1 text-text-normal">쿠폰명</label>
                <span className="text-blue-primary btn1">*</span>
              </div>
              <div className="flex-1">
                <InputField
                  placeholder="쿠폰명 입력"
                  {...register('name', {
                    required: '쿠폰명을 입력해주세요.',
                    minLength: {
                      value: 2,
                      message: '최소 2자 이상 입력해주세요.',
                    },
                    maxLength: {
                      value: 30,
                      message: '최대 30자까지 입력 가능합니다.',
                    },
                  })}
                  error={!!errors.name}
                  errorMessage={errors.name?.message}
                  helperText="쿠폰명은 사용자 화면에 노출되지 않습니다."
                />
              </div>
            </div>

            {/* 쿠폰 형식 */}
            <div className="flex items-center gap-4">
              <div className="flex min-w-[120px] items-center gap-1">
                <label className="btn1 text-text-normal">쿠폰 형식</label>
                <span className="text-blue-primary btn1">*</span>
              </div>
              <div className="flex-1">
                <div className="flex gap-4">
                  <Controller
                    name="format"
                    control={control}
                    render={({ field }) => (
                      <Radio
                        label="자동 발행"
                        value="AUTO_GENERATED"
                        checked={field.value === 'AUTO_GENERATED'}
                        onChange={(e) => field.onChange(e.target.value)}
                      />
                    )}
                  />
                  <Controller
                    name="format"
                    control={control}
                    render={({ field }) => (
                      <Radio
                        label="코드 지정"
                        value="DEFINED"
                        checked={field.value === 'DEFINED'}
                        onChange={(e) => field.onChange(e.target.value)}
                      />
                    )}
                  />
                </div>
              </div>
            </div>

            {/* 가변 영역 - 자동 발행일 때 */}
            {format === 'AUTO_GENERATED' && (
              <div className="space-y-4 rounded-md">
                {/* 쿠폰 개수와 태그 지정 */}
                <div className="flex items-center gap-4">
                  <div className="flex min-w-[120px] items-center gap-1">
                    <label className="btn2 text-text-normal">쿠폰 개수</label>
                  </div>
                  <div className="flex-1">
                    <InputField
                      type="number"
                      placeholder="개수 입력"
                      {...register('auto_generated_count', {
                        required: '쿠폰 개수를 입력해주세요.',
                        min: {
                          value: 1,
                          message: '최소 1개 이상 입력해주세요.',
                        },
                        valueAsNumber: true,
                      })}
                      error={!!errors.auto_generated_count}
                      errorMessage={errors.auto_generated_count?.message}
                      className="w-[100px]"
                    />
                  </div>

                  <div className="flex items-center gap-1">
                    <Controller
                      name="hasTag"
                      control={control}
                      render={({ field }) => (
                        <Checkbox
                          checked={field.value}
                          onChange={(e) => {
                            field.onChange(e.target.checked)
                            if (!e.target.checked) {
                              setValue('auto_generated_tag', '')
                            }
                          }}
                        />
                      )}
                    />
                    <div className="flex min-w-[120px] items-center gap-1">
                      <label className="btn1 text-text-normal">태그 지정</label>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-4">
                        <InputField
                          placeholder="영문 대문자 2~5자리 (예: TUK)"
                          {...register('auto_generated_tag', {
                            pattern: {
                              value: /^[A-Z]{2,5}$/,
                              message: '영문 대문자 2~5자리를 입력해주세요.',
                            },
                            validate: (value) => {
                              if (hasTag && !value) {
                                return '태그를 입력해주세요.'
                              }
                              return true
                            },
                          })}
                          disabled={!hasTag}
                          error={!!errors.auto_generated_tag}
                          errorMessage={errors.auto_generated_tag?.message}
                          className="flex-1"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 가변 영역 - 코드 지정일 때만 표시 */}
            {format === 'DEFINED' && (
              <div className="space-y-4 rounded-md">
                {/* 쿠폰 번호 */}
                <div className="flex items-center gap-4">
                  <div className="flex min-w-[120px] items-center gap-1">
                    <label className="btn2 text-text-normal">쿠폰 번호</label>
                  </div>
                  <div className="flex-1">
                    <InputField
                      placeholder="쿠폰 번호 입력 (예: AB12345, COUPN123456)"
                      {...register('defined_code', {
                        required: '쿠폰 번호를 입력해주세요.',
                        pattern: {
                          value: /^[A-Z]{2,5}\d{5,8}$/,
                          message:
                            '영문 대문자 2-5자 + 숫자 5-8자 조합을 입력해주세요.',
                        },
                      })}
                      error={!!errors.defined_code}
                      errorMessage={errors.defined_code?.message}
                      helperText="사용자에게 공유되는 쿠폰 번호입니다."
                    />
                  </div>
                </div>

                {/* 쿠폰 개수 */}
                <div className="flex items-center gap-4">
                  <div className="flex min-w-[120px] items-center gap-1">
                    <label className="btn2 text-text-normal">개수 제한</label>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-1">
                      <Controller
                        name="hasCountLimit"
                        control={control}
                        render={({ field }) => (
                          <Checkbox
                            checked={field.value}
                            onChange={(e) => {
                              field.onChange(e.target.checked)
                              if (!e.target.checked) {
                                setValue('defined_max_used_count', 0)
                              }
                            }}
                          />
                        )}
                      />
                      <div className="flex min-w-[120px] items-center gap-1">
                        <label className="btn1 text-text-normal">
                          개수 설정
                        </label>
                      </div>
                      <InputField
                        type="number"
                        placeholder="N개 사용시 만료"
                        {...register('defined_max_used_count', {
                          required: watch('hasCountLimit')
                            ? '쿠폰 개수를 입력해주세요.'
                            : false,
                          min: {
                            value: 1,
                            message: '최소 1개 이상 입력해주세요.',
                          },
                          valueAsNumber: true,
                        })}
                        disabled={!watch('hasCountLimit')}
                        error={!!errors.defined_max_used_count}
                        errorMessage={errors.defined_max_used_count?.message}
                        className="flex-1"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 쿠폰 종류 */}
            <div className="flex items-center gap-4">
              <div className="flex min-w-[120px] items-center gap-1">
                <label className="btn1 text-text-normal whitespace-nowrap">
                  쿠폰 종류
                </label>
                <span className="text-blue-primary btn1">*</span>
              </div>
              <div className="flex-1">
                <Controller
                  name="type"
                  control={control}
                  rules={{ required: '쿠폰 종류를 선택해주세요.' }}
                  render={({ field, fieldState }) => (
                    <div>
                      <Dropdown
                        options={COUPON_TYPE_OPTIONS}
                        value={field.value}
                        onChange={(value) => field.onChange(value)}
                        placeholder="쿠폰 종류 선택"
                      />
                      {fieldState.error && (
                        <p className="caption1 text-error mt-1 px-1 py-[2px]">
                          {fieldState.error.message}
                        </p>
                      )}
                    </div>
                  )}
                />
              </div>
              {type === 'PERCENTAGE' && (
                <InputField
                  type="number"
                  placeholder="0"
                  {...register('discount_percent', {
                    required: '할인율을 입력해주세요.',
                    min: { value: 1, message: '1% 이상 입력해주세요.' },
                    max: { value: 100, message: '100% 이하로 입력해주세요.' },
                    valueAsNumber: true,
                  })}
                  error={!!errors.discount_percent}
                  errorMessage={errors.discount_percent?.message}
                  suffix="%"
                />
              )}

              {type === 'AMOUNT' && (
                <InputField
                  type="number"
                  placeholder="0"
                  {...register('discount_price', {
                    required: '할인 금액을 입력해주세요.',
                    min: { value: 1, message: '1원 이상 입력해주세요.' },
                    valueAsNumber: true,
                  })}
                  error={!!errors.discount_price}
                  errorMessage={errors.discount_price?.message}
                  suffix="원"
                />
              )}

              {type === 'OCR_FREE' && (
                <InputField
                  type="text"
                  placeholder="OCR 무료"
                  disabled
                  className="bg-gray-100"
                />
              )}

              {type === 'DELIVERY_PRICE_FREE' && (
                <InputField
                  type="text"
                  placeholder="지정 배송비 무료"
                  disabled
                  className="bg-gray-100"
                />
              )}
            </div>

            {/* 최대 할인 금액 */}
            <div className="flex items-center gap-4">
              <div className="flex min-w-[120px] items-center gap-1">
                <label className="btn1 text-text-normal">최대 할인 금액</label>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-4">
                  <Controller
                    name="hasMaxDiscount"
                    control={control}
                    render={({ field }) => (
                      <Checkbox
                        checked={field.value}
                        onChange={(e) => {
                          field.onChange(e.target.checked)
                          if (!e.target.checked) {
                            setValue('max_discount_price', 0)
                          }
                        }}
                      />
                    )}
                  />
                  <InputField
                    type="number"
                    placeholder="0"
                    {...register('max_discount_price', {
                      min: { value: 0, message: '0원 이상 입력해주세요.' },
                      valueAsNumber: true,
                    })}
                    disabled={!hasMaxDiscount}
                    suffix="KRW"
                    className="flex-1"
                  />
                </div>
              </div>
            </div>

            {/* 최소 구매 금액 */}
            <div className="flex items-center gap-4">
              <div className="flex min-w-[120px] items-center gap-1">
                <label className="btn1 text-text-normal">최소 구매 금액</label>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-4">
                  <Controller
                    name="hasMinPurchase"
                    control={control}
                    render={({ field }) => (
                      <Checkbox
                        checked={field.value}
                        onChange={(e) => {
                          field.onChange(e.target.checked)
                          if (!e.target.checked) {
                            setValue('min_order_price', 0)
                          }
                        }}
                      />
                    )}
                  />
                  <InputField
                    type="number"
                    placeholder="0"
                    {...register('min_order_price', {
                      min: { value: 0, message: '0원 이상 입력해주세요.' },
                      valueAsNumber: true,
                    })}
                    disabled={!hasMinPurchase}
                    suffix="KRW"
                    className="flex-1"
                  />
                </div>
              </div>
            </div>

            {/* 유효 기간 */}
            <div className="flex items-center gap-4">
              <div className="flex min-w-[120px] items-center gap-1">
                <label className="btn1 text-text-normal">유효 기간</label>
                <span className="text-blue-primary btn1">*</span>
              </div>
              <div className="relative flex-1">
                <div className="flex items-center gap-4">
                  <Controller
                    name="start_date_time"
                    control={control}
                    rules={{
                      required: !noDateLimit ? '시작일을 선택해주세요.' : false,
                    }}
                    render={({ field, fieldState }) => (
                      <div className="relative z-50 flex-1">
                        <CalendarInput
                          value={
                            field.value ? dayjs(field.value).toDate() : null
                          }
                          onChange={(date) =>
                            field.onChange(
                              date ? dayjs(date).format('YYYY-MM-DD') : ''
                            )
                          }
                          disabled={noDateLimit}
                          className={fieldState.error ? 'border-error' : ''}
                        />
                        {fieldState.error && (
                          <p className="caption1 text-error mt-1 px-1 py-[2px]">
                            {fieldState.error.message}
                          </p>
                        )}
                      </div>
                    )}
                  />
                  <span className="text-text-alternative">~</span>
                  <Controller
                    name="end_date_time"
                    control={control}
                    rules={{
                      required: !noDateLimit ? '종료일을 선택해주세요.' : false,
                    }}
                    render={({ field, fieldState }) => (
                      <div className="relative z-50 flex-1">
                        <CalendarInput
                          value={
                            field.value ? dayjs(field.value).toDate() : null
                          }
                          onChange={(date) =>
                            field.onChange(
                              date ? dayjs(date).format('YYYY-MM-DD') : ''
                            )
                          }
                          disabled={noDateLimit}
                          className={fieldState.error ? 'border-error' : ''}
                        />
                        {fieldState.error && (
                          <p className="caption1 text-error mt-1 px-1 py-[2px]">
                            {fieldState.error.message}
                          </p>
                        )}
                      </div>
                    )}
                  />
                </div>
                <div className="mt-2">
                  <Controller
                    name="noDateLimit"
                    control={control}
                    render={({ field }) => (
                      <Checkbox
                        checked={field.value}
                        onChange={(e) => {
                          field.onChange(e.target.checked)
                          if (e.target.checked) {
                            setValue('start_date_time', '')
                            setValue('end_date_time', '')
                          }
                        }}
                      >
                        기한 제한 없음
                      </Checkbox>
                    )}
                  />
                </div>
              </div>
            </div>

            {/* 사용 횟수 */}
            <div className="flex items-center gap-4">
              <div className="flex min-w-[120px] items-center gap-1">
                <label className="btn1 text-text-normal">사용 횟수</label>
                <span className="text-blue-primary btn1">*</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm">동일 회원이 최대</span>
                  <InputField
                    type="number"
                    placeholder="1"
                    {...register('max_used_per_user_count', {
                      required: !noUsageLimit
                        ? '사용 횟수를 입력해주세요.'
                        : false,
                      min: { value: 1, message: '최소 1회 이상 입력해주세요.' },
                      valueAsNumber: true,
                    })}
                    disabled={noUsageLimit}
                    error={!!errors.max_used_per_user_count}
                    errorMessage={errors.max_used_per_user_count?.message}
                    className="w-20"
                  />
                  <span className="text-sm">회 까지 사용 가능</span>
                  <div className="ml-auto">
                    <Controller
                      name="noUsageLimit"
                      control={control}
                      render={({ field }) => (
                        <Checkbox
                          checked={field.value}
                          onChange={(e) => {
                            field.onChange(e.target.checked)
                            if (e.target.checked) {
                              setValue('max_used_per_user_count', 1)
                            }
                          }}
                        >
                          횟수 제한 없음
                        </Checkbox>
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* 하단 버튼 */}
        <div className="flex justify-center gap-2 border-t border-gray-200 bg-gray-50 py-5">
          <AdminButton
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={isPending}
          >
            취소
          </AdminButton>
          <AdminButton
            type="submit"
            variant="primary"
            disabled={!isFormValid || isPending}
            onClick={handleSubmit(onSubmit)}
          >
            {isPending ? '등록 중...' : '등록'}
          </AdminButton>
        </div>
      </div>
    </div>
  )
}
