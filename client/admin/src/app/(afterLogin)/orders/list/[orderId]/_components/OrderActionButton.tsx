import { usePatchPaymentRequest, usePostOrderStatus } from '@/api/orders'
import { AdminButton } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import type { OrderStatus } from '@tookscan/types'
import { formatWon } from '@tookscan/utils'
import { AdminAltModal } from './AdminAltModal'

interface Props {
  orderStatus: OrderStatus
  orderId: string
  finalPaymentAmount?: number
}

export const OrderActionButton = ({
  orderStatus,
  orderId,
  finalPaymentAmount,
}: Props) => {
  const { mutate: changeOrderStatus } = usePostOrderStatus()
  const { mutate: patchPaymentRequest } = usePatchPaymentRequest()
  const options = [
    {
      title: '도착 확인 요청',
      nextStatus: 'COMPANY_ARRIVED',
      image: '/images/arrive-image.png',
      value: 'APPLY_COMPLETED',
      description: '업체 도착',
      buttonText: '도착 확인',
    },
    {
      title: '결제 요청 필요',
      nextStatus: 'PAYMENT_WAITING',
      image: '/images/payment-image.png',
      value: 'COMPANY_ARRIVED',
      description: (
        <>
          최종 결제 금액은{' '}
          <span className="text-blue-primary">
            {formatWon(finalPaymentAmount || 0)}
          </span>
          입니다
          <br />
          해당 견적으로 고객에게 결제를 요청합니다.
        </>
      ),
      buttonText: '결제 요청',
    },
  ]
  const selectedOption = options.find((option) => option.value === orderStatus)
  const { openModal, closeModal } = useModal()
  const handleChangeOrderStatus = () => {
    changeOrderStatus({
      orderIds: [orderId],
      status: selectedOption?.nextStatus as OrderStatus,
    })
    closeModal()
  }
  const handlePaymentRequest = () => {
    patchPaymentRequest(orderId)
    closeModal()
  }
  //   도착 확인 버튼
  const handleConfirm = () => {
    openModal(
      <AdminAltModal
        title={selectedOption?.title || ''}
        image={selectedOption?.image || ''}
        description={selectedOption?.description || ''}
        handleChangeOrderStatus={
          selectedOption?.value === 'COMPANY_ARRIVED'
            ? handlePaymentRequest
            : handleChangeOrderStatus
        }
        closeModal={closeModal}
      />
    )
  }
  if (!selectedOption) return null

  return (
    <AdminButton
      className="ml-[100px] w-[116px]"
      size="md"
      onClick={handleConfirm}
    >
      {selectedOption?.buttonText}
    </AdminButton>
  )
}
