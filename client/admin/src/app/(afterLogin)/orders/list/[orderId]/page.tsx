'use client'

import { useState, useEffect } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import { OrderList } from '../../../_components/Detail/OrderList'
import { Icon, OrderStatusTag } from '@tookscan/components'
import type { OrderStatus } from '@tookscan/types'
import { getOrderDetailOverviews } from '@/api/order'
import { DeliveryDetail } from '@/app/(afterLogin)/_components/Detail/DeliveryDetail'
import { ScanTransmit } from '@/app/(afterLogin)/_components/Detail/ScanTransmit'

type TabType = '상품내역' | '결제내역' | '배송지정보' | '스캔본 전송'

const OrderDetailPage = () => {
  const params = useParams()
  const searchParams = useSearchParams()

  const orderId = Number(params.orderId)

  const orderNumber = searchParams.get('orderNumber') || ''
  const status = searchParams.get('status') || ''

  const [activeTab, setActiveTab] = useState<TabType>('상품내역')

  const [paymentData, setPaymentData] = useState({
    documentPrice: 0,
    deliveryPrice: 0,
    totalPrice: 0,
  })

  useEffect(() => {
    const fetchPaymentDetail = async () => {
      try {
        const orderDetail = await getOrderDetailOverviews(orderId)
        const payment = orderDetail.data.payment_info

        if (payment) {
          setPaymentData({
            documentPrice: payment.documents_price,
            deliveryPrice: payment.delivery_price,
            totalPrice: payment.total_price,
          })
        }
      } catch (error) {
        console.error('결제 정보를 불러오는 중 오류 발생:', error)
      }
    }

    if (orderId) {
      fetchPaymentDetail()
    }
  }, [orderId])

  return (
    <div className="mx-auto w-full">
      <div className="mb-4 flex items-center gap-2">
        <button className="flex items-center gap-1 text-gray-600 hover:text-gray-800">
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

      <div className="flex w-full flex-col rounded-md bg-white p-6">
        <div className="gap-2">
          <button className="flex flex-row gap-2">
            <Icon id="chat" className="h-5 w-5" /> 메모
          </button>
          {/* URL에서 받아온 orderNumber와 status를 사용 */}
          <div className="mb-4 flex flex-row items-center gap-4">
            <h2 className="text-xl font-semibold">주문번호 {orderNumber}</h2>
            <OrderStatusTag status={status as OrderStatus} />
          </div>
        </div>

        {/* 탭 메뉴 */}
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
        <div className="rounded-md bg-blue-secondary p-4">
          {activeTab === '상품내역' && <OrderList />}

          {activeTab === '결제내역' && (
            <div className="w-full">
              <h3 className="mb-2 w-full text-lg font-semibold">결제내역</h3>
              {paymentData.totalPrice === 0 ? (
                <div className="flex flex-col items-center justify-center p-6">
                  <div className="mb-4">(이미지)</div>
                  <p className="text-gray-600">
                    아직 결제 정보가 존재하지 않습니다.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-2 p-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">상품 금액</span>
                    <span className="font-semibold">
                      {paymentData.documentPrice.toLocaleString()}원
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">배송비</span>
                    <span className="font-semibold">
                      {paymentData.deliveryPrice.toLocaleString()}원
                    </span>
                  </div>
                  <div className="mt-2 flex justify-between border-t pt-2">
                    <span className="text-lg font-bold">총 결제 금액</span>
                    <span className="text-lg font-bold text-blue-600">
                      {paymentData.totalPrice.toLocaleString()}원
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === '배송지정보' && <DeliveryDetail />}

          {activeTab === '스캔본 전송' && <ScanTransmit />}
        </div>
      </div>
    </div>
  )
}

export default OrderDetailPage
