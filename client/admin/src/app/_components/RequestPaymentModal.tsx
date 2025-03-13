'use client'

import { patchPaymentRequest } from '@/api/payment'
import { Button, Confirm } from '@tookscan/components'
import { useCallback } from 'react'

// @@@결제 요청 내역 모달@@@

// orderId={orderId}
// bookPrice={상품 금액}
// optionPrice={옵션 금액}
// deliveryPrice={배송비}
// refund={환불}
// paymentMethod={결제수단}
// paymentPrice={결제 금액}
// 이렇게 보내주시면 됩니당

// 아이콘은 일부러 안넣었습니당
// 분명히 어딘가 사용했던 애들인거같은데 정확히 어디있는지 못찾겠어서 일단 안넣었어요
// 디자인 기준은 와이어프레임입니다

interface RequestPaymentModalProps {
  orderId: string
  bookPrice: number
  optionPrice: number
  deliveryPrice: number
  refund: number
  paymentMethod: string
  paymentPrice: number
  onClose: () => void
  onSuccess: () => void
}

const RequestPaymentModal = ({
  onClose,
  onSuccess,
  orderId,
  bookPrice,
  optionPrice,
  deliveryPrice,
  refund,
  paymentMethod,
  paymentPrice,
}: RequestPaymentModalProps) => {
  const handleSendPayment = useCallback(async () => {
    await patchPaymentRequest(orderId)
    // id값으로 결제 요청 api 호출
    onSuccess()
    onClose()
  }, [orderId, onClose, onSuccess])

  return (
    <Confirm title="결제 요청 내역">
      <div className="flex w-full flex-col gap-4 px-4 py-2 text-gray-800">
        <div className="text-left text-base font-bold">주문번호 {orderId}</div>

        <div className="flex flex-col gap-1 text-left text-base">
          <div>
            상품 금액{' '}
            <span className="font-bold">{bookPrice.toLocaleString()}원</span>
          </div>
          <div>
            옵션 금액{' '}
            <span className="font-bold">{optionPrice.toLocaleString()}원</span>
          </div>
          <div>
            배송비{' '}
            <span className="font-bold">
              {deliveryPrice.toLocaleString()}원
            </span>
          </div>
          <div className="font-bold text-red-500">
            환불 -{refund.toLocaleString()}원
          </div>
        </div>

        <hr className="border-gray-300" />

        <div className="flex flex-col items-end gap-1 text-base font-bold">
          <div>
            결제 수단 <span className="text-blue-primary">{paymentMethod}</span>
          </div>
          <div>
            결제 금액{' '}
            <span className="text-blue-primary">
              {paymentPrice.toLocaleString()}원
            </span>
          </div>
        </div>

        <div className="mt-2 flex w-full gap-2">
          <Button
            className="flex-1"
            variant="secondary"
            size="md"
            onClick={onClose}
          >
            닫기
          </Button>
          <Button
            className="flex-1"
            variant="primary"
            size="md"
            onClick={handleSendPayment}
          >
            전송하기
          </Button>
        </div>
      </div>
    </Confirm>
  )
}

export default RequestPaymentModal
