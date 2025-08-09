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
      <div className="p-8">
        <p className="h1 mb-4 whitespace-pre text-black">{title}</p>
        <p className="body2 text-black">{description}</p>
      </div>
      <div className="flex gap-2 px-6 py-5">
        <Button
          type="button"
          size="md"
          className="w-full"
          variant="secondary"
          onClick={closeSheet}
        >
          <span className="h2"> {cancelText} </span>
        </Button>
        <Button
          type="button"
          size="md"
          className="w-full"
          variant="primary"
          onClick={onConfirm}
        >
          <span className="h2">{confirmText}</span>
        </Button>
      </div>
    </div>
  )
}
