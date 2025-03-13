'use client'

import refundOrder from '@/assets/images/refundOrder.svg'
import { Button, Confirm } from '@tookscan/components'
import Image from 'next/image'

// #환불 처리 모달##@

// 아직 환불 API가 없네여 ㅎ
interface RefundOrderModalProps {
  orderId: string
  onClose: () => void
  onSuccess: () => void
}

// DeleteOrderModal과 거의 똑같이 작성했습니다

const RefundOrderModal = ({
  //   orderId,
  onClose,
  onSuccess,
}: RefundOrderModalProps) => {
  const handleRefundCheck = async () => {
    try {
      // TODO: 환불 API 연결하기!!!! 중요!!!!
      //   await refundOrder(orderId)
      // 안하면 바보~
      onSuccess()
      onClose()
    } catch (error) {
      console.error('Error deleting orders:', error)
    }
  }

  return (
    <Confirm title="환불처리">
      <div className="flex w-full flex-col items-center justify-center gap-6">
        <Image src={refundOrder} alt="툭스캔 배경" />

        <div className="flex flex-col items-center gap-[0.5rem]">
          <p className="text-lg font-bold">정말 환불하시겠어요?</p>

          <p className="text-sm text-gray-400">
            다시는 되돌릴 수 없다는 엄청 무서운 말..우리 굶길거야?
          </p>
        </div>

        <div className="flex w-full gap-3">
          <Button
            className="flex-1"
            variant="secondary"
            size="md"
            onClick={onClose}
          >
            취소
          </Button>
          <Button
            className="flex-1"
            variant="primary"
            size="md"
            onClick={handleRefundCheck}
          >
            확인
          </Button>
        </div>
      </div>
    </Confirm>
  )
}

export default RefundOrderModal
