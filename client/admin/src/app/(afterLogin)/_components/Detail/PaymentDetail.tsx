'use client'

import { getPaymentOverview } from '@/api'
import RefundOrderModal from '@/app/_components/RefundOrderModal'
import yetPay from '@/assets/images/yetPay.svg'
import { useModal } from '@tookscan/hooks'
import type { OrderStatus } from '@tookscan/types'
import { formatWon } from '@tookscan/utils'
import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'

// prePaymentStatuses를 컴포넌트 밖에서 선언하거나 useMemo 사용
const PRE_PAYMENT_STATUSES: OrderStatus[] = [
  'APPLY_COMPLETED',
  'COMPANY_ARRIVED',
  'PAYMENT_WAITING',
]

interface PaymentDetailProps {
  orderId: string
  status: OrderStatus // OrderStatus 타입 사용
}

interface PaymentData {
  documents_price: number
  delivery_price: number
  refund_price?: number
  payment_method:
    | 'EASY_PAY'
    | 'CARD'
    | 'VERTUAL_ACCOUNT'
    | 'PHONE'
    | 'ACCOUNT_TRANSFER'
    | 'GIFT_VOUCHER'
  payment_easy_pay?:
    | 'SSG'
    | 'TOSSPAY'
    | 'NAVERPAY'
    | 'SAMSUNGPAY'
    | 'APPLEPAY'
    | 'LPAY'
    | 'KAKAOPAY'
    | 'PINPAY'
    | 'PAYCO'
  total_price: number
}

export const PaymentDetail = ({ orderId, status }: PaymentDetailProps) => {
  const [paymentData, setPaymentData] = useState<PaymentData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const { openModal, closeModal } = useModal()

  // useMemo를 사용해서 prePaymentStatuses의 참조를 안정적으로 만듦 (또는 위에서 컴포넌트 외부 선언)
  const prePaymentStatuses = useMemo(() => PRE_PAYMENT_STATUSES, [])

  useEffect(() => {
    // 결제 전 상태라면 API 호출 없이 바로 로딩 완료 처리
    if (prePaymentStatuses.includes(status)) {
      setIsLoading(false)
      return
    }
    // 결제 진행된 상태라면 결제 정보 API 호출
    const fetchData = async () => {
      setIsLoading(true)
      try {
        const result = await getPaymentOverview(orderId)
        console.log('결제 정보 API 응답:', result)

        if (result?.data) {
          const {
            documents_price,
            delivery_price,
            refund_price,
            payment_method,
            payment_easy_pay,
            total_price,
          } = result.data

          setPaymentData({
            documents_price,
            delivery_price,
            refund_price,
            payment_method,
            payment_easy_pay,
            total_price,
          })
        } else {
          setPaymentData(null)
        }
      } catch (error) {
        console.error('결제 정보 불러오기 실패:', error)
        setPaymentData(null)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [orderId, status, prePaymentStatuses])

  // 결제 전 상태이면 결제 미완료 UI를 바로 반환
  if (prePaymentStatuses.includes(status)) {
    return (
      <div className="flex flex-col rounded-lg bg-white p-6">
        <h2 className="mb-4 text-start text-lg font-semibold">결제내역</h2>
        <div className="flex w-full flex-col items-center justify-center">
          <Image
            src={yetPay}
            alt="결제 미완료"
            width={100}
            height={100}
            draggable={false}
          />
          <p className="mt-4 text-lg font-bold text-black">
            아직 결제가 완료되지 않은 고객이에요!
          </p>
          <p className="text-gray-600">
            고객 결제가 완료된 뒤에 이용 가능합니다.
          </p>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return <div>로딩 중...</div>
  }

  // API 호출 후 결제 정보가 없을 경우에도 동일 UI 표시 (선택에 따라 메시지 수정 가능)
  if (!paymentData) {
    return (
      <div className="flex flex-col rounded-lg bg-white p-6">
        <h2 className="mb-4 text-start text-lg font-semibold">결제내역</h2>
        <div className="flex w-full flex-col items-center justify-center">
          <Image
            src={yetPay}
            alt="결제 미완료"
            width={100}
            height={100}
            draggable={false}
          />
          <p className="mt-4 text-lg font-bold text-black">
            아직 결제가 완료되지 않은 고객이에요!
          </p>
          <p className="text-gray-600">
            고객 결제가 완료된 뒤에 이용 가능합니다.
          </p>
        </div>
      </div>
    )
  }

  const {
    documents_price,
    delivery_price,
    refund_price,
    payment_method,
    payment_easy_pay,
    total_price,
  } = paymentData

  const paymentMethodMap: Record<string, string> = {
    CARD: '카드',
    VERTUAL_ACCOUNT: '현장결제',
    EASY_PAY: '간편결제',
    PHONE: '핸드폰 결제',
    ACCOUNT_TRANSFER: '무통장 입금',
    GIFT_VOUCHER: '상품권',
  }

  const easyPayMethodMap: Record<string, string> = {
    TOSS_PAY: '토스페이',
    NAVERPAY: '네이버페이',
    SAMSUNGPAY: '삼성페이',
    APPLEPAY: '애플페이',
    LPAY: 'L페이',
    KAKAOPAY: '카카오페이',
    PINPAY: '핀페이',
    PAYCO: '페이코',
    SSG: 'SSG',
  }

  const translatedPaymentMethod = paymentMethodMap[payment_method] || '기타'
  const translatedEasyPay =
    payment_method === 'EASY_PAY' && payment_easy_pay
      ? ` (${easyPayMethodMap[payment_easy_pay] || '기타'})`
      : ''

  const handleRefund = () => {
    openModal(
      <RefundOrderModal
        onClose={closeModal}
        orderId={orderId}
        onSuccess={function (): void {
          throw new Error('Function not implemented.')
        }}
      />
    )
    alert('환불 처리를 진행합니다.')
  }

  const handleCancelOrder = () => {
    alert('주문을 취소합니다.')
  }

  return (
    <div className="rounded-lg bg-white p-6">
      <h2 className="mb-4 text-lg font-semibold">결제내역</h2>
      <div className="mb-4 border-b pb-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-gray-600">📦 상품 금액</span>
          <span className="font-semibold">{formatWon(documents_price)}</span>
        </div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-gray-600">🚚 배송비</span>
          <span className="font-semibold">{formatWon(delivery_price)}</span>
        </div>
        {refund_price !== undefined && (
          <div className="mb-2 flex items-center justify-between text-red-500">
            <span>🔴 환불</span>
            <span>{formatWon(refund_price)}</span>
          </div>
        )}
      </div>
      <div className="mb-4 flex justify-between">
        <span className="text-gray-600">결제수단</span>
        <span className="font-semibold text-blue-500">
          {translatedPaymentMethod}
          {translatedEasyPay}
        </span>
      </div>
      <div className="flex justify-between font-semibold">
        <span>결제 금액</span>
        <span className="text-blue-500">{formatWon(total_price)}</span>
      </div>
      <div className="mt-6 flex justify-center gap-4">
        <button
          onClick={handleRefund}
          className="rounded-md bg-red-500 px-4 py-2 text-white"
        >
          환불처리
        </button>
        <button onClick={handleCancelOrder} className="text-blue-500 underline">
          주문취소
        </button>
      </div>
    </div>
  )
}
