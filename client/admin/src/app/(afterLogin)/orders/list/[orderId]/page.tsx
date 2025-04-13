'use client'

import { Icon, OrderStatusTag } from '@tookscan/components'
import type { OrderStatus } from '@tookscan/types'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import { OrderList } from '../../../_components/Detail/OrderList'

import WriteMemoModal from '@/app/_components/WriteMemoModal'
import { useModal } from '@tookscan/hooks'
import { useRouter } from 'next/navigation'
import { DeliveryDetail } from '../../../_components/Detail/DeliveryDetail'
import { PaymentDetail } from '../../../_components/Detail/PaymentDetail'
import { ScanTransmit } from '../../../_components/Detail/ScanTransmit'
import { useGetOrderDetail } from './_hooks'

type TabType = '상품내역' | '결제내역' | '배송지정보' | '스캔본 전송'

const OrderDetailPage = () => {
  const router = useRouter()

  const params = useParams()

  const orderId = String(params.orderId)
  const { data } = useGetOrderDetail({ orderId })

  const orderNumber = data?.data.order_number || ''
  const status = data?.data.order_status || ''

  const [activeTab, setActiveTab] = useState<TabType>('상품내역')
  const { openModal, closeModal } = useModal()

  const handleWriteMemoModal = () => {
    openModal(
      <WriteMemoModal
        onClose={closeModal}
        orderId={orderId}
        onSuccess={function (): void {
          throw new Error('Function not implemented.')
        }}
      />,
    )
  }
  return (
    <div className="mx-auto flex w-full flex-1 flex-col">
      <div className="mb-4 flex items-center gap-2">
        <button
          className="flex items-center gap-1 text-gray-600 hover:text-gray-800"
          onClick={() => router.push('/orders/list')}
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span>주문목록</span>
        </button>
      </div>

      <div className="flex h-full w-full flex-col rounded-md bg-white p-6">
        <div className="gap-2">
          <button
            className="flex flex-row gap-2"
            onClick={handleWriteMemoModal}
          >
            <div className="flex flex-row gap-2">
              <Icon id="chat" className="h-5 w-5" /> 메모
            </div>
          </button>

          <div className="mb-4 flex flex-row items-center gap-4">
            <h2 className="text-xl font-semibold">주문번호 {orderNumber}</h2>
            <OrderStatusTag status={status as OrderStatus} />
          </div>
        </div>

        <div className="mb-6 w-full border-b border-gray-200">
          <nav className="flex gap-8">
            {(
              ['상품내역', '결제내역', '배송지정보', '스캔본 전송'] as TabType[]
            ).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-2 font-semibold ${
                  activeTab === tab
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        {/* 탭 별 내용 렌더링 */}
        <div className="flex-1 rounded-md bg-blue-secondary p-4">
          {activeTab === '상품내역' && <OrderList />}

          {activeTab === '결제내역' && (
            <PaymentDetail orderId={orderId} status={status as OrderStatus} />
          )}

          {activeTab === '배송지정보' && <DeliveryDetail />}

          {activeTab === '스캔본 전송' && <ScanTransmit />}
        </div>
      </div>
    </div>
  )
}

export default OrderDetailPage
