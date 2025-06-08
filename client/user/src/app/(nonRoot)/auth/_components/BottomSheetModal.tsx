'use client'

import { Button, type ButtonVariant } from '@tookscan/components/ui/Button'
import { useBottomSheet } from '@tookscan/hooks'

interface BottomSheetModalProps {
  title: string
  message: string
  buttons: {
    label: string
    onClick?: () => void
    variant?: ButtonVariant
  }[]
}

export function BottomSheetModal({
  title,
  message,
  buttons,
}: BottomSheetModalProps) {
  const { close: closeSheet } = useBottomSheet()

  return (
    <div>
      <div className="p-8">
        <p className="h1 mb-4 text-black">{title}</p>
        <p className="text-text-normal body2">{message}</p>
      </div>
      <div className="flex gap-2 px-6 py-5">
        {buttons.map((button, idx) => (
          <Button
            variant={button.variant || 'primary'}
            key={idx}
            className="w-full"
            onClick={() => {
              closeSheet()
              button.onClick?.()
            }}
          >
            {button.label}
          </Button>
        ))}
      </div>
    </div>
  )
}
