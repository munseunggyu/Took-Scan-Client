'use client'

import { useToast } from '@tookscan/hooks/useToast'
import { Toast } from '../Toast'

export function ToastSheet() {
  const toasts = useToast((state) => state.toasts)

  if (toasts.length === 0) {
    return null
  }

  return (
    <div className="fixed bottom-4 left-1/2 z-[99999] flex -translate-x-1/2 transform flex-col gap-2 px-4 lg:bottom-8 lg:gap-4 lg:px-8">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} />
      ))}
    </div>
  )
}
