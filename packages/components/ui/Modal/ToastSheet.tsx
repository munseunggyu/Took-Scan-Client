'use client'

import clsx from 'clsx'
import { useEffect, useState } from 'react'
import { Icon } from '..'
import { useToast } from '../../../hooks'

export const ToastSheet = () => {
  const [visible, setVisible] = useState(false)
  const { isOpen, toasts } = useToast()

  useEffect(() => {
    if (toasts?.length > 0) {
      setVisible(true)

      const timeout = setTimeout(() => setVisible(false), 2700) // Fade-out before removal
      return () => clearTimeout(timeout)
    }
  }, [toasts])

  if (!isOpen) return null

  return (
    <div
      style={{ position: 'fixed', bottom: '20px', left: '50%', zIndex: 9999 }}
    >
      {toasts?.map((toast) => (
        <div
          key={toast.id}
          className={clsx(
            'body2 fixed bottom-20 left-1/2 z-[9999] flex w-fit -translate-x-1/2 items-center justify-center rounded-3xl bg-black/60 px-8 py-2 text-white',
            visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          )}
          style={{
            textAlign: 'center',
            whiteSpace: 'pre',
          }}
        >
          {toast.icon && <Icon id={toast.icon} width={20} height={20} />}
          {toast.message}
        </div>
      ))}
    </div>
  )
}
