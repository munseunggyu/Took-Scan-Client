'use client'

import WriteMemoModal from '@/app/_components/WriteMemoModal'
import { InfoField } from '@/components/common/InfoField'
import { AdminButton, Checkbox } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import { useState } from 'react'

interface Props {
  is_as_in_progress: boolean
  order_memo: string
  orderId: string
  editMode: boolean
}
export const OrderEtc = ({
  is_as_in_progress,
  order_memo,
  orderId,
  editMode,
}: Props) => {
  const [isAsInProgress, setIsAsInProgress] = useState(is_as_in_progress)
  const [memo, setMemo] = useState(order_memo)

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

  if (!editMode) {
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
  return (
    <div className="space-y-5 py-6">
      <h3 className="h3 flex items-center justify-between">5. 기타</h3>
      <div className="w-full">
        <div className="flex items-center gap-2 pb-4">
          <Checkbox
            checked={isAsInProgress}
            onChange={() => setIsAsInProgress(!isAsInProgress)}
          />
          <p>AS 작업 필요</p>
        </div>
        <textarea
          className="w-full border p-4"
          rows={20}
          placeholder={
            '주문 관련 메모를 작성해주세요.\nAS 작업이 필요한 경우 체크하고 이유를 작성해주세요.\nAS 작업이 완료된 경우 AS 작업 체크를 해제해주세요.'
          }
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
        />
      </div>
    </div>
  )
}
