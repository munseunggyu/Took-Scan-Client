'use client'

import { usePostOrderMemo } from '@/api/orders'
import { AdminButton, Checkbox, Icon } from '@tookscan/components'
import { useState } from 'react'

// ##메모 입력 모달@#

// id에 content로 입력한 메모를 전송합니당ㅇ

interface WroteMemoModalProps {
  orderId: string
  onClose: () => void
  onSuccess: () => void
  memo?: string
  isAsInProgress?: boolean
}

// DeleteOrderModal과 거의 똑같이 작성했습니다

const WriteMemoModal = ({
  orderId,
  onClose,
  onSuccess,
  memo: initialMemo,
  isAsInProgress: initialIsAsInProgress,
}: WroteMemoModalProps) => {
  const [memo, setMemo] = useState(initialMemo || '')
  const [isAsInProgress, setIsAsInProgress] = useState(
    initialIsAsInProgress || false
  )
  const { mutate: postOrderMemo } = usePostOrderMemo(orderId)
  const handleMemoCheck = async () => {
    if (!memo) {
      return
    }
    try {
      postOrderMemo({
        orderId,
        content: memo || '',
        isAsInProgress,
      })
      onSuccess()
      onClose()
    } catch (error) {}
  }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-[40rem] overflow-hidden rounded-md bg-white shadow-lg">
        <div className="flex items-center justify-between bg-black px-5 py-4 text-white">
          <h3>AS / 메모 편집</h3>
          <button onClick={onClose}>
            <Icon id="close" width={20} height={20} />
          </button>
        </div>
        <div className="w-full p-5">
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
        <div className="flex justify-center gap-2 py-5">
          <AdminButton variant="secondary" onClick={onClose}>
            취소
          </AdminButton>
          <AdminButton disabled={!memo} onClick={handleMemoCheck}>
            저장
          </AdminButton>
        </div>
      </div>
    </div>
  )
}

export default WriteMemoModal
