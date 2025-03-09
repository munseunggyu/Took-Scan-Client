'use client'

import { Icon } from '@tookscan/components'
import { useEffect, useState } from 'react'

interface SelectBarProps {
  selectedCount: number
  extraActionText?: string // 추가 버튼 텍스트 (없으면 표시 X)
  onExtraAction?: () => void
  onDelete?: () => void
}

export const SelectBar = ({
  selectedCount,
  extraActionText,
  onExtraAction,
  onDelete,
}: SelectBarProps) => {
  const [isDeleted, setIsDeleted] = useState(false)

  // 선택 개수가 변경되면 다시 표시
  useEffect(() => {
    if (selectedCount > 0) {
      setIsDeleted(false)
    }
  }, [selectedCount])

  const handleDelete = () => {
    setIsDeleted(true)
    if (onDelete) onDelete()
  }

  return (
    <div className="flex h-[3.375rem] items-center gap-2 rounded-[3.13rem] bg-blue-shadow px-6 py-4">
      {!isDeleted ? (
        <>
          <div className="rounded-[2.8rem] bg-white px-3 py-1 text-sm font-semibold text-blue-primary">
            {selectedCount}개 선택
          </div>

          {extraActionText && (
            <button
              onClick={onExtraAction}
              className="px-3 py-1 text-sm font-semibold text-blue-primary"
            >
              {extraActionText}
            </button>
          )}

          <button
            onClick={handleDelete}
            className="flex items-center gap-[0.25rem] px-3 py-1 text-sm font-semibold text-error"
          >
            <span>삭제</span>
            <Icon id="delete" width={18} height={18} className="text-error" />
          </button>
        </>
      ) : null}
    </div>
  )
}
