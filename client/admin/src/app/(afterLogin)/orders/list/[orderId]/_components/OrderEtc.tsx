import WriteMemoModal from '@/app/_components/WriteMemoModal'
import { InfoField } from '@/components/common/InfoField'
import { AdminButton } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'

interface Props {
  is_as_in_progress: boolean
  order_memo: string
  orderId: string
}
export const OrderEtc = ({ is_as_in_progress, order_memo, orderId }: Props) => {
  const { openModal, closeModal } = useModal()
  const handleWriteMemoModal = () => {
    openModal(
      <WriteMemoModal
        onClose={closeModal}
        orderId={orderId}
        onSuccess={closeModal}
        memo={order_memo}
        isAsInProgress={is_as_in_progress}
      />
    )
  }
  return (
    <div>
      <InfoField
        title="5. 기타"
        rows={[
          [
            {
              label: 'AS 여부',
              content: is_as_in_progress ? 'AS 작업 필요' : '-',
            },
          ],
          [{ label: '메모', content: order_memo }],
        ]}
      >
        <div>
          <AdminButton
            className="btn1 h-[46px]"
            variant="secondary"
            size="md"
            onClick={handleWriteMemoModal}
          >
            메모 편집
          </AdminButton>
        </div>
      </InfoField>
    </div>
  )
}
