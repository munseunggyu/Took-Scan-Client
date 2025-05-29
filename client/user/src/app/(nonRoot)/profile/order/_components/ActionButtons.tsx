'use client'

import { Button } from '@tookscan/components'

interface ActionButtonsProps {
  onCancel: () => void
  disabled?: boolean
  cancelText: string
  confirmText: string
}

export function ActionButtons({
  onCancel,
  disabled,
  cancelText,
  confirmText,
}: ActionButtonsProps) {
  return (
    <div className="fixed bottom-0 left-0 flex w-full">
      <button
        type="button"
        className="h2 text-blue-primary bg-blue-shadow flex h-[70px] min-w-[112px] flex-1 items-center justify-center"
        onClick={onCancel}
      >
        {cancelText}
      </button>
      <Button
        type="submit"
        variant="primary"
        className="h-[70px] flex-[4] rounded-none"
        disabled={disabled}
      >
        <span className="h2">{confirmText}</span>
      </Button>
    </div>
  )
}
