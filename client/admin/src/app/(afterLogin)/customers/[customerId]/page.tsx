/* eslint-disable max-lines */
'use client'

import { useCustomerDetail } from '@/api/account'
import { useDeleteUser } from '@/api/account/mutations'
import UserDetailModal from '@/app/_components/UserDetailModal'
import { AdminButton, Confirm } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import { useParams, useRouter } from 'next/navigation'

export default function CustomerDetail() {
  const { customerId } = useParams()
  const router = useRouter()
  const { openModal, closeModal } = useModal()

  const { data } = useCustomerDetail(customerId as string)
  const { mutate: deleteCustomer } = useDeleteUser()

  const customer = data?.data

  const handleOrderHistory = () => {
    router.push('/orders/list')
  }

  const handleList = () => {
    router.push('/customers/customersList')
  }

  const handleEdit = () => {
    router.push(`/customers/${customerId}/edit`)
  }

  const handleDelete = () => {
    const handleDeleteConfirm = () => {
      deleteCustomer([customerId as string], {
        onSuccess: () => {
          closeModal()
          router.replace('/customers/customersList')
        },
      })
    }

    openModal(
      <Confirm title="삭제 하시겠습니까?">
        <div className="flex gap-4">
          <AdminButton
            variant="secondary"
            size="md"
            onClick={closeModal}
            className="w-[177px]"
          >
            취소
          </AdminButton>
          <AdminButton
            variant="primary"
            isError
            size="md"
            onClick={handleDeleteConfirm}
            className="w-[177px]"
          >
            삭제
          </AdminButton>
        </div>
      </Confirm>
    )
  }

  const handleMemoEdit = () => {
    openModal(
      <UserDetailModal
        type="customer"
        id={customerId as string}
        onSave={() => {
          // 메모 저장 후 처리
        }}
        onClose={closeModal}
      />
    )
  }

  if (!customer) {
    return
  }

  return (
    <div className="mx-auto w-full max-w-7xl">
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
                  {customer.is_deleted ? '탈퇴 회원' : '정상 회원'}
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
          <div className="grid grid-cols-2 border-y border-blue-200">
            {/* Left Column */}
            <div className="">
              <div className="flex border-b border-blue-200">
                <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                  이름
                </div>
                <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                  {customer.name}
                </div>
              </div>
              <div className="flex border-b border-blue-200">
                <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                  휴대폰 번호
                </div>
                <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                  {customer.phone_number}
                </div>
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
                <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                  {customer.email}
                </div>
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
            <h2 className="text-text-normal text-xl font-semibold">
              3. 주문 정보
            </h2>
            <AdminButton
              variant="secondary"
              size="md"
              className="w-[108px] whitespace-nowrap"
              onClick={handleOrderHistory}
            >
              주문 이력 확인
            </AdminButton>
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
            <h2 className="text-text-normal text-xl font-semibold">4. 기타</h2>
            <AdminButton
              variant="secondary"
              size="md"
              className="w-[108px] whitespace-nowrap"
              onClick={handleMemoEdit}
            >
              메모 편집
            </AdminButton>
          </div>
          <div className="border-y border-blue-200">
            <div className="flex">
              <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                메모
              </div>
              <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                {customer.memo}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Buttons */}
        <div className="mt-8 flex justify-center gap-3">
          <AdminButton
            variant="secondary"
            size="md"
            className="w-[116px]"
            onClick={handleDelete}
            isError
          >
            삭제
          </AdminButton>
          <AdminButton
            variant="secondary"
            size="md"
            className="w-[116px]"
            onClick={handleList}
          >
            목록
          </AdminButton>
          <AdminButton
            variant="primary"
            size="md"
            className="w-[116px]"
            onClick={handleEdit}
          >
            수정
          </AdminButton>
        </div>
      </div>
    </div>
  )
}
