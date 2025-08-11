'use client'

import { AdminButton, Icon } from '@tookscan/components'
import { useEffect, useState } from 'react'

import { accountKeys, putUserDetail, useCustomerDetail } from '@/api/account'
import { useQueryClient } from '@tanstack/react-query'

interface Props {
  type: 'customer' | 'order'
  id: string
  initialMemo?: string
  initialIsAsInProgress?: boolean
  onSave: (memo: string, isAsInProgress?: boolean) => void
  onClose: () => void
}

const MemoEditModal = ({
  type,
  id,
  initialMemo = '',
  initialIsAsInProgress = false,
  onSave,
  onClose,
}: Props) => {
  const queryClient = useQueryClient()
  const [memo, setMemo] = useState<string | null>(initialMemo)
  const [isAsInProgress, setIsAsInProgress] = useState<boolean>(
    initialIsAsInProgress
  )

  // 고객 상세 정보 가져오기 (고객의 경우에만)
  const { data: customerData } = useCustomerDetail(
    type === 'customer' && id ? id : ''
  )

  const handleSubmit = async () => {
    try {
      if (type === 'customer') {
        if (!customerData?.data) return
        await putUserDetail(id, {
          ...customerData.data,
          memo,
        })
        queryClient.invalidateQueries({ queryKey: accountKeys.all })
        onSave(memo || '')
      } else {
        // 메모가 없으면 "-"로 처리 (API 요구사항)
        onSave(memo || '-', isAsInProgress)
      }
      onClose()
    } catch (error) {
      console.error('Error updating memo:', error)
    }
  }

  useEffect(() => {
    if (type === 'customer' && customerData?.data) {
      setMemo(customerData.data.memo)
    }
  }, [customerData, type])

  const getTitle = () => {
    return type === 'customer' ? '고객 메모 편집' : '주문 메모 편집'
  }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-[40rem] overflow-hidden rounded-md bg-white shadow-lg">
        <div className="flex items-center justify-between bg-black px-5 py-4 text-white">
          <h3>{getTitle()}</h3>
          <button onClick={onClose}>
            <Icon id="close" width={20} height={20} />
          </button>
        </div>
        <div className="w-full p-5">
          <textarea
            className="w-full border p-4"
            rows={20}
            placeholder="메모를 작성해주세요."
            value={memo || undefined}
            onChange={(e) => setMemo(e.target.value)}
          />
          {type === 'order' && (
            <div className="mt-4 flex items-center gap-2">
              <input
                type="checkbox"
                id="as-in-progress"
                checked={isAsInProgress}
                onChange={(e) => setIsAsInProgress(e.target.checked)}
                className="rounded"
              />
              <label htmlFor="as-in-progress" className="text-sm">
                AS 필요
              </label>
            </div>
          )}
        </div>
        <div className="flex justify-center gap-2 py-5">
          <AdminButton variant="secondary" onClick={onClose}>
            취소
          </AdminButton>
          <AdminButton onClick={handleSubmit}>저장</AdminButton>
        </div>
      </div>
    </div>
  )
}

export default MemoEditModal
