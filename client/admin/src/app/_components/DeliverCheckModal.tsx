import { Button, Confirm } from '@tookscan/components'
import type { OrderStatus } from '@tookscan/types'
import Image from 'next/image'
import { postOrderStatus } from '../../api/orders/apis'
import deliveredCheck from '../../assets/images/deliverOrder.svg'

interface DeliverCheckModalProps {
  orderIds: string[]
  onClose: () => void
  onSuccess: () => void
}

const DeliverCheckModal = ({
  orderIds,
  onClose,
  onSuccess,
}: DeliverCheckModalProps) => {
  const handleDeliverCheck = async () => {
    try {
      const response = await postOrderStatus(
        orderIds,
        'COMPANY_ARRIVED' as OrderStatus
      )
      if (response.success === true) {
        onSuccess()
        onClose()
      } else {
        console.error('API 호출 실패:', response)
      }
    } catch (error) {
      console.error('Error updating order status:', error)
    }
  }

  return (
    <Confirm title="일괄 도착확인">
      <div className="flex w-full flex-col items-center justify-center gap-6">
        <Image src={deliveredCheck} alt="툭스캔 배경" />
        <p className="text-center">
          총 <strong>{orderIds.length}</strong>개의 주문상태를 <br />
          <strong>업체도착</strong>으로 변경할게요.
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
            onClick={handleDeliverCheck}
          >
            확인
          </Button>
        </div>
      </div>
    </Confirm>
  )
}

export default DeliverCheckModal
