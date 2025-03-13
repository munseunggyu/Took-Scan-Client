import refundOrder from '@/assets/images/refundOrder.svg'
import { Button, Confirm } from '@tookscan/components'
import Image from 'next/image'

interface RefundOrderModalProps {
  orderId: string
  onClose: () => void
  onSuccess: () => void
}

const RefundOrderModal = ({
  orderId,
  onClose,
  onSuccess,
}: RefundOrderModalProps) => {
  const handleDeleteCheck = async () => {
    try {
      // TODO: 환불 API 연결하기!!!! 중요!!!!
      await refundOrder(orderId)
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

        <p className="text-center">
          총 <strong>{orderIds.length}</strong>개의 주문을 <br />
          제거할게요.
        </p>

        <div className="flex w-full gap-3">
          <Button
            className="flex-1"
            variant="disabled"
            size="md"
            onClick={onClose}
          >
            취소
          </Button>
          <Button
            className="flex-1"
            variant="primary"
            size="md"
            onClick={handleDeleteCheck}
          >
            확인
          </Button>
        </div>
      </div>
    </Confirm>
  )
}

export default RefundOrderModal
