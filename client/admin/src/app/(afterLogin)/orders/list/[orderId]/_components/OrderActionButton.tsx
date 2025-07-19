import {
  usePatchPaymentRequest,
  usePostCompanyArrived,
  usePostOrderStatus,
  usePostRecoveryCompleted,
  useSendPDF,
} from '@/api/orders'
import { AdminAltModal } from '@/components/common'
import { AdminButton } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import type { OrderStatus } from '@tookscan/types'
import { formatWon } from '@tookscan/utils'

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
  const { mutate: postCompanyArrived } = usePostCompanyArrived()
  const { mutate: postRecoveryCompleted } = usePostRecoveryCompleted()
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
    {
      title: '메일전송',
      nextStatus: 'RECOVERY_IN_PROGRESS',
      image: '/images/email-image.png',
      value: 'SCAN_COMPLETED',
      description: (
        <>
          고객에게 PDF 파일이
          <br />
          담긴 메일을 전송합니다.
        </>
      ),
      buttonText: '메일 전송',
    },
    {
      title: '복원 완료',
      nextStatus: 'POST_WAITING',
      image: '/images/delivery-image.png',
      value: 'RECOVERY_IN_PROGRESS',
      description: '택배 대기',
      buttonText: '복원 완료',
    },
    {
      title: '메일 재전송',
      nextStatus: '',
      image: '/images/email-image.png',
      value: 'ALL_COMPLETED',
      description: (
        <>
          고객에게 PDF 파일이
          <br />
          담긴 메일을 재전송합니다.
        </>
      ),
      buttonText: '메일 재전송',
    },
  ]
  const selectedOption = options.find((option) => option.value === orderStatus)
  const { openModal, closeModal } = useModal()
  const { mutate: sendPDF } = useSendPDF()
  const handleSendPDF = () => {
    sendPDF(orderId)
  }
  const handlePostCompanyArrived = () => {
    postCompanyArrived([orderId])
  }
  const handlePostRecoveryCompleted = () => {
    postRecoveryCompleted([orderId])
  }
  const handleChangeOrderStatus = () => {
    changeOrderStatus({
      orderIds: [orderId],
      status: selectedOption?.nextStatus as OrderStatus,
    })
  }
  const handlePaymentRequest = () => {
    patchPaymentRequest(orderId)
  }
  //   도착 확인 버튼
  const handleConfirm = () => {
    openModal(
      <AdminAltModal
        title={selectedOption?.title || ''}
        image={selectedOption?.image || ''}
        description={selectedOption?.description || ''}
        handleChangeOrderStatus={() => {
          switch (selectedOption?.value) {
            case 'APPLY_COMPLETED':
              handlePostCompanyArrived()
              break
            case 'COMPANY_ARRIVED':
              handlePaymentRequest()
              break
            case 'SCAN_COMPLETED':
              handleSendPDF()
              break
            case 'RECOVERY_IN_PROGRESS':
              handlePostRecoveryCompleted()
              break
            case 'ALL_COMPLETED':
              handleSendPDF()
              break
            default:
              handleChangeOrderStatus()
              break
          }
          closeModal()
        }}
        closeModal={closeModal}
      />
    )
  }
  if (!selectedOption) return null

  return (
    <>
      <AdminButton className="w-[116px]" size="md" onClick={handleConfirm}>
        {selectedOption?.buttonText}
      </AdminButton>
    </>
  )
}
