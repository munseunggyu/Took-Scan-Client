'use client'

import { Button } from '@tookscan/components'
import { useBottomSheet } from '@tookscan/hooks'

interface ConfirmBottomSheetProps {
  title: string
  description: string
  confirmText: string
  cancelText: string
  onConfirm: () => void
}

export default function ConfirmBottomSheet({
  title,
  description,
  confirmText,
  cancelText,
  onConfirm,
}: ConfirmBottomSheetProps) {
  const { close: closeSheet } = useBottomSheet()

  return (
    <div>
      <div className="px-8 pb-12 pt-8">
        <p className="h1 mb-4 whitespace-pre text-black">{title}</p>
        <p className="body2 text-black">{description}</p>
      </div>
      <div className="flex">
        <button
          type="button"
          className="bg-blue-shadow text-blue-primary flex h-[70px] w-full items-center justify-center"
          onClick={closeSheet}
        >
          <span className="h2"> {cancelText} </span>
        </button>
        <Button
          type="button"
          variant="primary"
          className="h-[70px] w-full rounded-none"
          onClick={onConfirm}
        >
          <span className="h2">{confirmText}</span>
        </Button>
      </div>
    </div>
  )
}
