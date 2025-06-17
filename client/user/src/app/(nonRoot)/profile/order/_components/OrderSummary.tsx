'use client'

import type { OrderDetail } from '@/types'
import { useToast } from '@tookscan/hooks'

interface OrderSummaryProps {
  order: OrderDetail
}

export function OrderSummary({ order }: OrderSummaryProps) {
  const { showToast } = useToast()

  const copyOrderNumber = async () => {
    await navigator.clipboard.writeText(order.order_number)
    showToast('주문 번호를 복사했어요!')
  }

  return (
    <div>
      <div className="border-blue-primary bg-blue-primary flex h-9 items-center justify-between rounded-t-md border-[1.6px] px-3">
        <div className="flex w-full items-center justify-between">
          <span className="btn1 text-white">{order.order_number}</span>
          <button
            onClick={copyOrderNumber}
            aria-label="주문번호 복사"
            className="flex h-6 w-6 items-center justify-center"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="10"
              height="13"
              fill="none"
              viewBox="0 0 10 13"
            >
              <path
                fill="#fff"
                d="M9.97 7.187v3.634c-.001.83-.567 1.428-1.354 1.428h-5.2c-.78 0-1.353-.598-1.353-1.415V3.51c0-.81.571-1.413 1.34-1.414H8.63c.762 0 1.338.602 1.338 1.4zm-.879-.006V3.59c0-.398-.164-.572-.542-.572H3.484c-.381 0-.544.17-.544.569v7.168c0 .398.165.572.542.572h5.065c.38 0 .544-.171.545-.57z"
              ></path>
              <path
                fill="#fff"
                d="M.303 4.35V1.652C.304.853.88.25 1.64.25h4.365c.226 0 .416.167.446.385a.46.46 0 0 1-.305.515.6.6 0 0 1-.19.02q-2.12.002-4.24.001c-.37 0-.535.174-.535.564v5.422c0 .225-.115.393-.309.458a.406.406 0 0 1-.482-.175.6.6 0 0 1-.083-.294C.301 6.214.303 5.282.303 4.349"
              ></path>
            </svg>
          </button>
        </div>
      </div>
      <div className="flex items-center justify-between rounded-b-md border-b-[1.6px] border-l-[1.6px] border-r-[1.6px] bg-white px-3 py-2">
        <div>
          <div className="mb-1">
            <span className="text-text-alternative body2 mr-2">주문일시</span>
            <span className="text-text-normal body2">{order.order_date}</span>
          </div>
          <div>
            <span className="text-text-alternative body2 mr-2">결제일시</span>
            {order.order_status === 'PAYMENT_WAITING' ? (
              <span className="text-error body2">
                {`${order.payment_expiration_date} 까지 결제 필요`}
              </span>
            ) : (
              <span className="text-text-alternative body2">
                {order.payment_date ? order.payment_date : '-'}
              </span>
            )}
          </div>
        </div>
        {order.order_status === 'CANCEL' && (
          <div className="flex items-center rounded-[100px] bg-[rgba(255,94,71,0.10)] px-2 py-[2px]">
            <span className="text-error btn2">주문 취소</span>
          </div>
        )}
        {order.order_status === 'SCAN_IN_PROGRESS' && (
          <div className="flex items-center rounded-[100px] bg-[rgba(0,230,118,0.12)] px-2 py-[2px]">
            <span className="text-success-dark btn2">스캔 중</span>
          </div>
        )}
      </div>
    </div>
  )
}
