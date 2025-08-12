'use client'

import type { CouponType } from '@/api/coupon'
import { useGetCouponTemplateDetail } from '@/api/coupon/queries'
import { Dropdown } from '@/components'
import {
  AdminButton,
  CalendarInput,
  Checkbox,
  InputField,
} from '@tookscan/components'
import { useModal } from '@tookscan/hooks'

const COUPON_TYPE_OPTIONS: { value: CouponType; label: string }[] = [
  { value: 'PERCENTAGE', label: '퍼센트 할인' },
  { value: 'AMOUNT', label: '정액 할인' },
  { value: 'DELIVERY_PRICE_FREE', label: '무료 배송' },
  { value: 'OCR_FREE', label: 'OCR 무료' },
]

export const CouponDetailModal = ({ id }: { id: string }) => {
  const { closeModal } = useModal()
  const { data: couponTemplateDetail } = useGetCouponTemplateDetail(id)

  if (!couponTemplateDetail) {
    return (
      <div className="w-full max-w-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="h2 text-text-normal">쿠폰 상세</h2>
          <button
            onClick={closeModal}
            className="text-text-alternative hover:text-text-normal"
          >
            ✕
          </button>
        </div>
        <div className="flex items-center justify-center py-8">
          <p className="text-text-alternative">로딩 중...</p>
        </div>
      </div>
    )
  }

  const coupon = couponTemplateDetail.data

  return (
    <div className="w-full max-w-2xl">
      {/* 헤더 */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="h2 text-text-normal">쿠폰 상세</h2>
        <button
          onClick={closeModal}
          className="text-text-alternative hover:text-text-normal"
        >
          ✕
        </button>
      </div>

      {/* 폼 */}
      <div className="space-y-6">
        {/* 쿠폰명 */}
        <div className="flex items-center gap-4">
          <div className="flex min-w-[80px] items-center gap-1">
            <label className="btn1 text-text-normal">쿠폰명</label>
            <span className="text-blue-primary btn1">*</span>
          </div>
          <div className="flex-1">
            <InputField value={coupon.name} readOnly className="bg-gray-50" />
          </div>
        </div>

        {/* 쿠폰 형식 */}
        <div className="flex items-center gap-4">
          <div className="flex min-w-[80px] items-center gap-1">
            <label className="btn1 text-text-normal">쿠폰 형식</label>
            <span className="text-blue-primary btn1">*</span>
          </div>
          <div className="flex-1">
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  checked={coupon.format === 'AUTO_GENERATED'}
                  readOnly
                  className="text-blue-primary"
                />
                <span className="text-sm">자동 발행</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  checked={coupon.format === 'DEFINED'}
                  readOnly
                  className="text-blue-primary"
                />
                <span className="text-sm">코드 지정</span>
              </label>
            </div>
          </div>
        </div>

        {/* 가변 영역 - 자동 발행일 때 */}
        {coupon.format === 'AUTO_GENERATED' && (
          <div className="space-y-4 rounded-md">
            {/* 쿠폰 개수와 태그 지정 */}
            <div className="flex items-center gap-4">
              <div className="flex min-w-[56px] items-center gap-1">
                <label className="btn2 text-text-normal">쿠폰 개수</label>
              </div>
              <div className="flex-1">
                <InputField
                  type="number"
                  value={coupon.auto_generated_count}
                  readOnly
                  className="w-[100px] bg-gray-50"
                />
              </div>

              <div className="flex items-center gap-1">
                <Checkbox checked={!!coupon.auto_generated_tag} readOnly />
                <div className="flex min-w-[80px] items-center gap-1">
                  <label className="btn1 text-text-normal">태그 지정</label>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-4">
                    <InputField
                      value={coupon.auto_generated_tag || ''}
                      readOnly
                      className="flex-1 bg-gray-50"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 가변 영역 - 코드 지정일 때만 표시 */}
        {coupon.format === 'DEFINED' && (
          <div className="space-y-4 rounded-md">
            {/* 쿠폰 번호 */}
            <div className="flex items-center gap-4">
              <div className="flex min-w-[80px] items-center gap-1">
                <label className="btn2 text-text-normal">쿠폰 번호</label>
              </div>
              <div className="flex-1">
                <InputField
                  value={coupon.defined_code}
                  readOnly
                  className="bg-gray-50"
                />
              </div>
            </div>

            {/* 쿠폰 개수 */}
            <div className="flex items-center gap-4">
              <div className="flex min-w-[80px] items-center gap-1">
                <label className="btn2 text-text-normal">개수 제한</label>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1">
                  <Checkbox
                    checked={coupon.defined_max_used_count !== null}
                    readOnly
                  />
                  <div className="flex min-w-[80px] items-center gap-1">
                    <label className="btn1 text-text-normal">개수 설정</label>
                  </div>
                  <InputField
                    type="number"
                    value={coupon.defined_max_used_count || ''}
                    readOnly
                    className="flex-1 bg-gray-50"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 쿠폰 종류 */}
        <div className="flex items-center gap-4">
          <div className="flex min-w-[80px] items-center gap-1">
            <label className="btn1 text-text-normal whitespace-nowrap">
              쿠폰 종류
            </label>
            <span className="text-blue-primary btn1">*</span>
          </div>
          <div className="flex-1">
            <Dropdown
              options={COUPON_TYPE_OPTIONS}
              value={coupon.type}
              onChange={() => {}}
              readOnly
            />
          </div>
          {coupon.type === 'PERCENTAGE' && (
            <InputField
              type="number"
              value={coupon.discount_percent}
              readOnly
              suffix="%"
              className="bg-gray-50"
            />
          )}

          {coupon.type === 'AMOUNT' && (
            <InputField
              type="number"
              value={coupon.discount_price}
              readOnly
              suffix="원"
              className="bg-gray-50"
            />
          )}

          {coupon.type === 'OCR_FREE' && (
            <InputField
              type="text"
              value="OCR 무료"
              readOnly
              className="bg-gray-100"
            />
          )}

          {coupon.type === 'DELIVERY_PRICE_FREE' && (
            <InputField
              type="text"
              value="지정 배송비 무료"
              readOnly
              className="bg-gray-100"
            />
          )}
        </div>

        {/* 최대 할인 금액 */}
        <div className="flex items-center gap-4">
          <div className="flex min-w-[80px] items-center gap-1">
            <label className="btn1 text-text-normal">최대 할인 금액</label>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-4">
              <Checkbox checked={coupon.max_discount_price !== null} readOnly />
              <InputField
                type="number"
                value={coupon.max_discount_price || 0}
                readOnly
                suffix="KRW"
                className="flex-1 bg-gray-50"
              />
            </div>
          </div>
        </div>

        {/* 최소 구매 금액 */}
        <div className="flex items-center gap-4">
          <div className="flex min-w-[80px] items-center gap-1">
            <label className="btn1 text-text-normal">최소 구매 금액</label>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-4">
              <Checkbox checked={coupon.min_order_price !== null} readOnly />
              <InputField
                type="number"
                value={coupon.min_order_price || 0}
                readOnly
                suffix="KRW"
                className="flex-1 bg-gray-50"
              />
            </div>
          </div>
        </div>

        {/* 유효 기간 */}
        <div className="flex items-center gap-4">
          <div className="flex min-w-[80px] items-center gap-1">
            <label className="btn1 text-text-normal">유효 기간</label>
            <span className="text-blue-primary btn1">*</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <CalendarInput
                value={
                  coupon.start_date_time
                    ? new Date(coupon.start_date_time)
                    : null
                }
                onChange={() => {}}
                disabled
                className="flex-1 bg-gray-50"
              />
              <span className="text-text-alternative">~</span>
              <CalendarInput
                value={
                  coupon.end_date_time ? new Date(coupon.end_date_time) : null
                }
                onChange={() => {}}
                disabled
                className="flex-1 bg-gray-50"
              />
            </div>
            <div className="mt-2">
              <Checkbox
                checked={!coupon.start_date_time && !coupon.end_date_time}
                readOnly
              >
                기한 제한 없음
              </Checkbox>
            </div>
          </div>
        </div>

        {/* 사용 횟수 */}
        <div className="flex items-center gap-4">
          <div className="flex min-w-[80px] items-center gap-1">
            <label className="btn1 text-text-normal">사용 횟수</label>
            <span className="text-blue-primary btn1">*</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-sm">동일 회원이 최대</span>
              <InputField
                type="number"
                value={coupon.max_used_per_user_count || ''}
                readOnly
                className="w-20 bg-gray-50"
              />
              <span className="text-sm">회 까지 사용 가능</span>
              <div className="ml-auto">
                <Checkbox
                  checked={coupon.max_used_per_user_count === null}
                  readOnly
                >
                  횟수 제한 없음
                </Checkbox>
              </div>
            </div>
          </div>
        </div>

        {/* 하단 버튼 */}
        <div className="mt-8 flex gap-3">
          <AdminButton
            type="button"
            variant="secondary"
            size="md"
            onClick={closeModal}
            className="flex-1"
          >
            닫기
          </AdminButton>
        </div>
      </div>
    </div>
  )
}
