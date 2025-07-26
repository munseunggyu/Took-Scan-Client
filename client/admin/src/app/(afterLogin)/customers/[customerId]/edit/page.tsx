/* eslint-disable max-lines */
'use client'

import type { Address } from '@/api/account'
import { useCustomerDetail } from '@/api/account'
import { useUpdateUserDetail } from '@/api/account/mutations'
import { Dropdown } from '@/components'
import { fetchKakaoAddress } from '@tookscan/api'
import { AdminButton, InputField } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import { DELIVERY_OPTIONS } from '@tookscan/utils'
import { useParams, useRouter } from 'next/navigation'
import DaumPostcodeEmbed from 'react-daum-postcode'
import { Controller, useForm } from 'react-hook-form'

interface FormValues {
  name: string
  phone_number: string
  email: string
  address: Address | null
  delivery_request: string
  customDeliveryRequest?: string
  memo: string
}

export default function CustomerEditPage() {
  const { customerId } = useParams()
  const router = useRouter()
  const { data } = useCustomerDetail(customerId as string)
  const { openModal, closeModal } = useModal()
  const { register, control, setValue, handleSubmit, watch } =
    useForm<FormValues>({
      values: {
        name: data?.data.name || '',
        phone_number: data?.data.phone_number || '',
        email: data?.data.email || '',
        address: data?.data.address || null,
        delivery_request: data?.data.delivery_request || '',
        memo: data?.data.memo || '',
      },
    })

  const customer = data?.data

  const { mutate: putUserDetail } = useUpdateUserDetail(customerId as string)

  const handleList = () => {
    router.push('/customers/customersList')
  }

  const handleEdit = () => {
    router.push(`/customers/${customerId}/edit`)
  }

  const onBack = () => {
    router.back()
  }

  const selectedDeliveryRequest = watch('delivery_request')
  const showCustomInput =
    selectedDeliveryRequest &&
    !DELIVERY_OPTIONS.slice(0, -1).includes(selectedDeliveryRequest)

  const handleSearchAddress = async () => {
    openModal(
      <DaumPostcodeEmbed
        style={{ width: '100%', height: 400 }}
        onComplete={async (data) => {
          const baseAddr = data.roadAddress || data.address
          try {
            const doc = await fetchKakaoAddress(baseAddr)
            if (doc) {
              setValue('address.address_name', doc.address_name, {
                shouldValidate: true,
              })
              setValue('address.region_1depth_name', doc.region_1depth_name)
              setValue('address.region_2depth_name', doc.region_2depth_name)
              setValue('address.region_3depth_name', doc.region_3depth_name)
              setValue('address.region_4depth_name', doc.region_4depth_name)
              setValue('address.zone_code', doc.zone_code, {
                shouldValidate: true,
              })
              setValue('address.address_detail', '')
              setValue('address.longitude', doc.longitude)
              setValue('address.latitude', doc.latitude)
            }
          } catch (e) {
            console.error('카카오 주소 API 실패', e)
          } finally {
            closeModal()
          }
        }}
        autoClose={false}
      />
    )
  }

  const onSubmit = handleSubmit((data) => {
    if (!customer) return

    putUserDetail(
      {
        ...customer,
        ...data,
        delivery_request:
          data.customDeliveryRequest || data.delivery_request === '선택안함'
            ? ''
            : data.delivery_request,
      },
      {
        onSuccess: () => {
          router.push(`/customers/${customerId}`)
        },
      }
    )
  })

  if (!customer) {
    return
  }

  return (
    <div>
      <form onSubmit={onSubmit}>
        <div className="rounded-lg border-gray-200 bg-white p-6 shadow-sm">
          {/* Section 1: 가입 정보 */}
          <div className="mb-8">
            <h2 className="text-text-normal mb-4 text-xl font-semibold">
              1. 가입 정보
            </h2>
            <div className="grid grid-cols-2 border-y border-blue-200">
              {/* Left Column */}
              <div>
                <div className="flex border-b border-blue-200">
                  <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    가입일
                  </div>
                  <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                    {customer.sign_up_date}
                  </div>
                </div>
                <div className="flex border-b border-blue-200">
                  <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    가입방식
                  </div>
                  <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                    {customer.provider === 'DEFAULT'
                      ? '자사 회원가입'
                      : customer.provider === 'KAKAO'
                        ? '카카오 로그인'
                        : customer.provider === 'GOOGLE'
                          ? '구글 로그인'
                          : '네이버 로그인'}
                  </div>
                </div>
                <div className="flex border-b border-blue-200">
                  <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    이메일 주소
                  </div>
                  <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                    {customer.email}
                  </div>
                </div>
                <div className="flex border-b border-blue-200">
                  <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    출생연도
                  </div>
                  <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                    {customer.birth}
                  </div>
                </div>
                <div className="flex border-b border-blue-200">
                  <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    회원상태
                  </div>
                  <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                    {customer.deleted_at ? '탈퇴 회원' : '정상 회원'}
                  </div>
                </div>
                <div className="flex">
                  <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    탈퇴일
                  </div>
                  <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                    {customer.deleted_at}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div>
                <div className="flex border-b border-blue-200">
                  <div className="h-12 flex-1 bg-white py-3" />
                </div>
                <div className="flex border-b border-blue-200">
                  <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    ID
                  </div>
                  <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                    {customer.serial_id}
                  </div>
                </div>
                <div className="flex border-b border-blue-200">
                  <div className="h-12 flex-1 bg-white py-3" />
                </div>
                <div className="flex border-b border-blue-200">
                  <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    성별
                  </div>
                  <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                    {customer.gender}
                  </div>
                </div>
                <div className="flex border-b border-blue-200">
                  <div className="h-12 flex-1 bg-white py-3" />
                </div>
                <div className="flex">
                  <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    탈퇴 사유
                  </div>
                  <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                    {customer.reason_deletion}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: 회원 정보 */}
          <div className="mb-8">
            <h2 className="text-text-normal mb-4 text-xl font-semibold">
              2. 회원 정보
            </h2>
            <div className="grid grid-cols-2">
              {/* Left Column */}

              <div>
                <div className="flex items-center gap-2">
                  <div className="text-text-alternative w-32 border-y border-blue-200 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    이름
                  </div>
                  <InputField {...register('name')} className="flex-1" />
                </div>
              </div>

              {/* Right Column */}
              <div>
                <div className="flex items-center gap-2">
                  <div className="text-text-alternative w-32 border-y border-blue-200 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    이메일 주소
                  </div>
                  <InputField {...register('email')} className="flex-1" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                휴대폰 번호
              </div>
              <InputField {...register('phone_number')} className="flex-1" />
            </div>

            <div className="flex gap-2">
              <div className="text-text-alternative w-32 border-y border-blue-200 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                배송지 주소
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex gap-x-2">
                  <Controller
                    control={control}
                    rules={{ required: true }}
                    name="address.zone_code"
                    render={({ field }) => (
                      <InputField {...field} placeholder="우편번호" disabled />
                    )}
                  />

                  <Controller
                    control={control}
                    rules={{ required: true }}
                    name="address.address_name"
                    render={({ field }) => (
                      <InputField {...field} placeholder="주소 입력" disabled />
                    )}
                  />

                  <AdminButton
                    variant="secondary"
                    type="button"
                    size="md"
                    className="min-w-[108px] whitespace-nowrap"
                    onClick={handleSearchAddress}
                  >
                    주소 검색
                  </AdminButton>
                </div>
                <Controller
                  control={control}
                  name="address.address_detail"
                  render={({ field }) => (
                    <InputField {...field} placeholder="상세주소 입력" />
                  )}
                />
                <div className="flex gap-2">
                  <Controller
                    control={control}
                    name="delivery_request"
                    render={({ field }) => (
                      <Dropdown
                        options={DELIVERY_OPTIONS.map((option) => {
                          return { label: option, value: option }
                        })}
                        className="whitespace-nowrap"
                        value={field.value}
                        onChange={(value) => {
                          field.onChange(value)
                          setValue('customDeliveryRequest', '')
                        }}
                      />
                    )}
                  />
                  <Controller
                    name="customDeliveryRequest"
                    control={control}
                    render={({ field }) => (
                      <InputField
                        {...field}
                        className="text-text-normal"
                        placeholder="요청 사항을 입력하세요"
                        disabled={!showCustomInput}
                      />
                    )}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: 수료 정보 */}
          <div className="mb-8">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-text-normal text-xl font-semibold">
                3. 주문 정보
              </h2>
            </div>
            <div className="grid grid-cols-2 border-y border-blue-200">
              {/* Left Column */}
              <div className="">
                <div className="flex border-b border-blue-200">
                  <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    누적 주문 건수
                  </div>
                  <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                    {customer.total_order_count} 건
                  </div>
                </div>
                <div className="flex">
                  <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    누적 결제 금액
                  </div>
                  <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                    {customer.total_payment_amount.toLocaleString()} 원
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div>
                <div className="flex">
                  <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    누적 주문 책 수
                  </div>
                  <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                    {customer.total_order_document_count} 건
                  </div>
                </div>
                <div className="flex border-t border-blue-200">
                  <div className="h-12 flex-1 bg-white py-3" />
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: 기타 */}
          <div className="mb-8">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-text-normal text-xl font-semibold">
                4. 기타
              </h2>
            </div>
            <textarea
              {...register('memo')}
              placeholder="10,000페이지 까지 신청 가능"
              rows={5}
              className="w-full flex-1 rounded-md border border-gray-300 p-2"
            />
          </div>

          {/* Bottom Buttons */}
          <div className="mt-8 flex justify-center gap-3">
            <AdminButton
              variant="secondary"
              size="md"
              className="w-[116px]"
              onClick={onBack}
              type="button"
              isError
            >
              취소
            </AdminButton>
            <AdminButton
              variant="secondary"
              size="md"
              className="w-[116px]"
              type="button"
              onClick={handleList}
            >
              목록
            </AdminButton>
            <AdminButton
              variant="primary"
              size="md"
              className="w-[116px]"
              type="submit"
              onClick={handleEdit}
            >
              저장
            </AdminButton>
          </div>
        </div>
      </form>
    </div>
  )
}
