'use client'

import { postOrderMemo } from '@/api/orders/apis'
import { Button, Confirm } from '@tookscan/components'
import { useState } from 'react'

// ##메모 입력 모달@#

// id에 content로 입력한 메모를 전송합니당ㅇ

interface WroteMemoModalProps {
  orderId: string
  onClose: () => void
  onSuccess: () => void
}

// DeleteOrderModal과 거의 똑같이 작성했습니다

const WriteMemoModal = ({
  orderId,
  onClose,
  onSuccess,
}: WroteMemoModalProps) => {
  const [content, setContent] = useState('')
  const handleMemoCheck = async () => {
    try {
      await postOrderMemo(orderId, content, false)
      onSuccess()
      onClose()
    } catch (error) {}
  }

  return (
    <Confirm title="메모">
      <div className="flex w-full flex-col items-center justify-center gap-6">
        <div className="bg-blue-secondary h-64 w-64 overflow-auto rounded-md p-2">
          <textarea
            className="h-full w-full resize-none whitespace-pre-wrap break-words bg-transparent text-sm text-gray-800 outline-none"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="메모를 작성해주세요."
          />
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
            onClick={handleMemoCheck}
          >
            확인
          </Button>
        </div>
      </div>
    </Confirm>
  )
}

export default WriteMemoModal
