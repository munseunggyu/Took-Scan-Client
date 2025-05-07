'use client'

import { Icon } from '@tookscan/components'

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
  return (
    <div className="bg-blue-shadow flex h-[3.375rem] items-center gap-2 rounded-[3.13rem] px-6 py-4">
      <>
        <div className="text-blue-primary rounded-[2.8rem] bg-white px-3 py-1 text-sm font-semibold">
          {selectedCount}개 선택
        </div>

        {extraActionText && (
          <button
            onClick={onExtraAction}
            className="text-blue-primary px-3 py-1 text-sm font-semibold"
          >
            {extraActionText}
          </button>
        )}

        {onDelete && (
          <button
            onClick={onDelete}
            className="text-error flex items-center gap-[0.25rem] px-3 py-1 text-sm font-semibold"
          >
            <span>삭제</span>
            <Icon
              id="delete"
              width={18}
              height={18}
              className="text-error relative top-[-1px]"
            />
          </button>
        )}
      </>
    </div>
  )
}

export default SelectBar
