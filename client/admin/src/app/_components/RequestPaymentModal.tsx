'use client'

import { patchPaymentRequest } from '@/api/payment'
import { Button, Confirm } from '@tookscan/components'
import { formatWon } from '@tookscan/utils'
import { useCallback } from 'react'

interface RequestPaymentModalProps {
  orderId: string
  bookPrice: number
  deliveryPrice: number

  paymentPrice: number
  onClose: () => void
  onSuccess: () => void
}

const RequestPaymentModal = ({
  onClose,
  onSuccess,
  orderId,
  bookPrice,

  deliveryPrice,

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
            <span className="font-bold">{formatWon(bookPrice)}</span>
          </div>
          <div></div>
          <div>
            배송비{' '}
            <span className="font-bold">
              {formatWon(deliveryPrice)}
            </span>
          </div>
        </div>

        <hr className="border-gray-300" />

        <div className="flex flex-col items-end gap-1 text-base font-bold">
          <div>
            결제 확정 금액{' '}
            <span className="text-blue-primary">
              {formatWon(paymentPrice)}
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
