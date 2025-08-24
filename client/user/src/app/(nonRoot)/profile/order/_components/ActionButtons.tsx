'use client'

import { Button } from '@tookscan/components'
import clsx from 'clsx'

interface ActionButtonsProps {
  onCancel: () => void
  disabled?: boolean
  cancelText: string
  confirmText: string
  className?: string
}

export function ActionButtons({
  onCancel,
  disabled,
  cancelText,
  confirmText,
  className,
}: ActionButtonsProps) {
  return (
    <div
      className={clsx(
        'fixed bottom-0 left-0 flex w-full gap-2 bg-white p-5 lg:hidden',
        className
      )}
    >
      <Button
        type="button"
        className="w-full flex-1 whitespace-nowrap"
        variant="secondary"
        onClick={onCancel}
      >
        {cancelText}
      </Button>
      <Button
        type="submit"
        variant="primary"
        className="w-full flex-[2]"
        disabled={disabled}
      >
        {confirmText}
      </Button>
    </div>
  )
}
