'use client'

import cancelOrder from '@/assets/images/cancelOrder.svg'
import { Button, Confirm } from '@tookscan/components'
import Image from 'next/image'

// #주문 취소 모달 - 주문 삭제 API는 있는데 주문 취소 API는 아예 없어서 이거도 일단 연결 안했어요

// DeleteOrderModal과 거의 똑같이 작성했습니다
interface CancelOrderModalProps {
  orderId: string
  onClose: () => void
  onSuccess: () => void
}

const CancelOrderModal = ({
  //   orderId,
  onClose,
  onSuccess,
}: CancelOrderModalProps) => {
  const handleCancelCheck = async () => {
    try {
      // TODO: 주문 취소 API 연결하기!!!! 중요!!!!
      //   await cancelOrder(orderId)
      // 안하면 바보~
      onSuccess()
      onClose()
    } catch (error) {
      console.error('Error deleting orders:', error)
    }
  }

  return (
    <Confirm title="주문취소">
      <div className="flex w-full flex-col items-center justify-center gap-6">
        <Image src={cancelOrder} alt="툭스캔 배경" />

        <div className="flex flex-col items-center gap-[0.5rem]">
          <p className="text-lg font-bold">주문을 취소할게요</p>

          <p className="text-sm text-gray-400">
            주문 취소 시 생기는 일! 우리가 굶음!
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
            onClick={handleCancelCheck}
          >
            확인
          </Button>
        </div>
      </div>
    </Confirm>
  )
}

export default CancelOrderModal
