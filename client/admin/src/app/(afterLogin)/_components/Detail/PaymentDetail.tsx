'use client'

import { getPaymentOverview } from '@/api'
import { useEffect, useState } from 'react'
import { formatWon } from '@tookscan/utils'
import Image from 'next/image'
import yetPay from '@/assets/images/yetPay.svg'

interface PaymentDetailProps {
  orderId: string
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

export const PaymentDetail = ({ orderId }: PaymentDetailProps) => {
  const [paymentData, setPaymentData] = useState<PaymentData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      try {
        const result = await getPaymentOverview(orderId)
        console.log('결제 정보 API 응답:', result) // API 연동 확인용 로그

        // 실제 API 응답 구조에 맞춰서 data 유무 확인
        if (result?.data) {
          const {
            documents_price,
            delivery_price,
            refund_price,
            payment_method,
            payment_easy_pay,
            total_price,
          } = result.data

          // 결제 정보가 존재하면 paymentData 설정
          setPaymentData({
            documents_price,
            delivery_price,
            refund_price,
            payment_method,
            payment_easy_pay,
            total_price,
          })
        } else {
          // 결제 정보가 없거나 null이라면 null로 설정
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
  }, [orderId])

  if (isLoading) {
    return <div>로딩 중...</div>
  }

  // 결제 정보가 없을 경우
  if (!paymentData) {
    return (
      <div className="flex flex-col rounded-lg bg-white p-6 shadow-md">
        <h2 className="mb-4 text-start text-lg font-semibold">결제내역</h2>
        <div className="flex w-full flex-col items-center justify-center">
          <Image src={yetPay} alt="결제 미완료" width={100} height={100} />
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

  // 결제 정보가 있을 경우
  const {
    documents_price,
    delivery_price,
    refund_price,
    payment_method,
    payment_easy_pay,
    total_price,
  } = paymentData

  // 결제수단 변환 맵
  const paymentMethodMap: Record<string, string> = {
    CARD: '카드',
    VERTUAL_ACCOUNT: '현장결제',
    EASY_PAY: '간편결제',
    PHONE: '핸드폰 결제',
    ACCOUNT_TRANSFER: '무통장 입금',
    GIFT_VOUCHER: '상품권',
  }

  // 간편결제 타입 변환 맵
  const easyPayMethodMap: Record<string, string> = {
    TOSSPAY: '토스페이',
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

  // 환불 처리
  const handleRefund = () => {
    alert('환불 처리를 진행합니다.')
  }

  // 주문 취소
  const handleCancelOrder = () => {
    alert('주문을 취소합니다.')
  }

  return (
    <div className="rounded-lg bg-white p-6 shadow-md">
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
        <span className="text-blue-500">{formatWon(total_price)}원</span>
      </div>
      <div className="mt-6 flex gap-4">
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
