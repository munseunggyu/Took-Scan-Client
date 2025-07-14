/* eslint-disable max-lines */
'use client'

import type { Address } from '@/api/account'
import { useCustomerDetail } from '@/api/account'
import { useUpdateUserDetail } from '@/api/account/mutations'
import { AdminButton, InputField } from '@tookscan/components'
import { useParams, useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'

interface FormValues {
  name: string
  phone_number: string
  email: string
  address: Address | null
  delivery_request: string
  memo: string
}

export default function CustomerEditPage() {
  const { customerId } = useParams()
  const router = useRouter()
  const { data } = useCustomerDetail(customerId as string)
  const form = useForm<FormValues>({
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

  const onSubmit = form.handleSubmit((data) => {
    if (!customer) return

    putUserDetail(
      { ...customer, ...data },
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
            <h2 className="mb-4 text-base font-semibold text-blue-900">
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
                    정상 회원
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
            <h2 className="mb-4 text-base font-semibold text-blue-900">
              2. 회원 정보
            </h2>
            <div className="grid grid-cols-2 border-y border-blue-200">
              {/* Left Column */}
              <div className="">
                <div className="flex border-b border-blue-200">
                  <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    이름
                  </div>
                  <InputField {...form.register('name')} className="flex-1" />
                </div>
                <div className="flex border-b border-blue-200">
                  <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    휴대폰 번호
                  </div>
                  <InputField
                    {...form.register('phone_number')}
                    className="flex-1"
                  />
                </div>
                <div className="flex">
                  <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    배송지 주소
                  </div>
                  <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                    {customer.address?.address_name}{' '}
                    {customer.address?.address_detail}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div>
                <div className="flex border-b border-blue-200">
                  <div className="h-12 flex-1 bg-white py-3" />
                </div>
                <div className="flex">
                  <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    이메일 주소
                  </div>
                  <InputField {...form.register('email')} className="flex-1" />
                </div>
                <div className="flex border-t border-blue-200">
                  <div className="h-12 flex-1 bg-white py-3" />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: 수료 정보 */}
          <div className="mb-8">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-semibold text-blue-900">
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
              <h2 className="text-base font-semibold text-blue-900">4. 기타</h2>
            </div>
            <textarea
              {...form.register('memo')}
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
