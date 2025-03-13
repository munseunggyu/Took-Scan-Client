'use client'

import { useState, useEffect } from 'react'
// import { useParams } from 'next/navigation'

import { OrderList } from '../../_components/OrderList'
import { Icon, OrderStatusTag } from '@tookscan/components'
// import type {OrderStatus} from '@tookscan/types'
import { getOrderDetailOverviews } from '@/api/order'

type TabType = '상품내역' | '결제내역' | '배송지정보' | '스캔본 전송'

const OrderDetailPage = () => {
  const orderId = 4
  const orderNumber = 34343435
  const status = 'COMPANY_ARRIVED'

  // 현재 활성화된 탭
  const [activeTab, setActiveTab] = useState<TabType>('상품내역')

  // 결제 정보 상태 추가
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

    fetchPaymentDetail()
  }, [])

  return (
    <div className="mx-auto w-full">
      {/* 상단 - 뒤로가기 버튼 & 주문목록 */}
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
          <div className="mb-4 flex flex-row items-center gap-4">
            <h2 className="text-xl font-semibold">주문번호 {orderNumber}</h2>
            <OrderStatusTag status={status} />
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
        <div>
          {activeTab === '상품내역' && <OrderList />}

          {activeTab === '결제내역' && (
            <div className="w-full">
              <h3 className="mb-2 w-full text-lg font-semibold">결제내역</h3>

              {/* 결제 전 */}
              {paymentData.totalPrice === 0 ? (
                <div className="flex flex-col items-center justify-center p-6">
                  <div className="mb-4">(이미지)</div>
                  <p className="text-gray-600">
                    아직 결제 정보가 존재하지 않습니다.
                  </p>
                </div>
              ) : (
                /* 결제 후 */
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

          {activeTab === '배송지정보' && (
            <div>
              <h3 className="mb-2 text-lg font-semibold">배송지정보</h3>
              <p>이곳에 배송지정보 관련 내용을 표시합니다.</p>
            </div>
          )}

          {activeTab === '스캔본 전송' && (
            <div>
              <h3 className="mb-2 text-lg font-semibold">스캔본 전송</h3>
              <p>이곳에 스캔본 전송 관련 내용을 표시합니다.</p>
            </div>
          )}
        </div>

        {/* 하단 결제 정보 및 버튼들 */}
        <div className="mt-6 flex flex-col items-end justify-end gap-4 text-end">
          {/* 합계 금액 박스 */}
          <div className="flex w-full flex-col items-end justify-end">
            <div className="flex gap-2">
              <span className="text-gray-600">상품금액</span>
              <span className="font-semibold">
                {paymentData.documentPrice.toLocaleString()}원
              </span>
            </div>
            <div className="flex gap-2">
              <span className="text-gray-600">배송비</span>
              <span className="font-semibold">
                {paymentData.deliveryPrice.toLocaleString()}원
              </span>
            </div>
            <div className="mt-2 flex gap-2 pt-2">
              <span className="text-lg font-bold">총합계</span>
              <span className="text-lg font-bold text-blue-600">
                {paymentData.totalPrice.toLocaleString()}원
              </span>
            </div>
          </div>

          {/* 버튼들 */}
          <div className="flex gap-2">
            <button className="rounded-md border border-gray-300 px-4 py-2 hover:bg-gray-100">
              수정하기
            </button>
            <button className="rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
              결제 요청
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderDetailPage
