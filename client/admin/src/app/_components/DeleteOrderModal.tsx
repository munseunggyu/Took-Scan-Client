import { Button, Confirm } from '@tookscan/components'
import Image from 'next/image'
import { deleteOrder } from '../../api/orders/apis'
import deleteOrders from '../../assets/images/deleteOrder.svg'

interface DeleteOrderModalProps {
  orderIds: string[]
  onClose: () => void
  onSuccess: () => void
}

const DeleteOrderModal = ({
  orderIds,
  onClose,
  onSuccess,
}: DeleteOrderModalProps) => {
  const handleDeleteCheck = async () => {
    try {
      await deleteOrder(orderIds)
      onSuccess()
      onClose()
    } catch (error) {
      console.error('Error deleting orders:', error)
    }
  }

  return (
    <Confirm title="주문제거">
      <div className="flex w-full flex-col items-center justify-center gap-6">
        <Image src={deleteOrders} alt="툭스캔 배경" />
        {/* 선택된 주문 개수 표시 */}
        <p className="text-center">
          총 <strong>{orderIds.length}</strong>개의 주문을 <br />
          제거할게요.
        </p>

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
            onClick={handleDeleteCheck}
          >
            확인
          </Button>
        </div>
      </div>
    </Confirm>
  )
}

export default DeleteOrderModal
