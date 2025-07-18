import React from 'react'
import { Button } from '@tookscan/components'
import { Icon } from '@tookscan/components'

interface CaseModalProps {
  title: string
  message: string
  onLeftClick?: () => void
  onRightClick?: () => void
  leftButtonType?: 'primary' | 'secondary' | 'danger'
  rightButtonType?: 'primary' | 'secondary' | 'danger'
  leftButtonText?: string
  rightButtonText?: string
  children?: React.ReactNode // 아이콘/이미지 등 삽입용
}

export const CaseModal: React.FC<CaseModalProps> = ({
  title,
  message,
  onLeftClick,
  onRightClick,
  leftButtonType = 'secondary',
  rightButtonType = 'primary',
  leftButtonText = '취소',
  rightButtonText = '확인',
  children,
}) => {
  return (
    <div className="w-full max-w-[380px] rounded-3xl bg-white p-0 shadow-xl">
      <div className="flex flex-col items-center rounded-3xl bg-white px-6 pb-6 pt-8">
        <div className="mb-2 text-center text-lg font-semibold text-gray-800">
          {title}
        </div>
        <div className="mb-4 w-full border-b border-gray-200" />
        {children && <div className="mb-2 flex justify-center">{children}</div>}
        <div className="mb-8 flex min-h-[24px] items-center justify-center text-center text-base font-medium text-gray-700">
          {message}
        </div>
        <div className="flex w-full gap-3">
          {leftButtonText && (
            <Button
              className="flex-1 rounded-xl border px-0 py-3 text-base font-semibold transition"
              onClick={onLeftClick}
              variant={leftButtonType}
            >
              {leftButtonText}
            </Button>
          )}
          {rightButtonText && (
            <Button
              className="flex-1 rounded-xl border px-0 py-3 text-base font-semibold transition"
              onClick={onRightClick}
              variant={rightButtonType}
            >
              {rightButtonText}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default CaseModal
