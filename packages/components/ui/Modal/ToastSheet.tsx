'use client'

import clsx from 'clsx'
import { useEffect, useState } from 'react'
import { Icon } from '..'
import { useToast } from '../../../hooks'

type ToastVariant = 'default' | 'error' | 'success' | 'info'
type ToastSize = 'desktop' | 'mobile'

const defaultPadding: Record<ToastSize, string> = {
  desktop: 'px-[2.5rem] py-[0.88rem] body3 rounded-[6.25rem]',
  mobile: 'px-[2rem] py-[0.62rem] body2 rounded-[6.25rem]',
}
const nonDefaultPadding: Record<ToastSize, string> = {
  desktop: 'px-[1rem] py-[0.88rem] body3 rounded-[0.5rem]',
  mobile: 'px-[0.75rem] py-[0.62rem] body2 rounded-[0.5rem]',
}
// 필요하다면 위의 두 객체에서 값 다르게 지정

const colorStyles: Record<ToastVariant, string> = {
  default: 'bg-[#00000099]  text-white',
  error: 'bg-error opacity-50 text-white',
  success: 'bg-success-dark opacity-50 text-white',
  info: 'bg-black opacity-50 text-white',
}

const iconMap: Record<ToastVariant, string> = {
  default: '', // 아이콘 없음
  error: 'infoCircle',
  success: 'infoCircle',
  info: 'infoCircle',
}

export const ToastSheet = () => {
  const [visible, setVisible] = useState(false)
  const { isOpen, toasts } = useToast()

  useEffect(() => {
    if (toasts?.length > 0) {
      setVisible(true)
      const t = setTimeout(() => setVisible(false), 2700)
      return () => clearTimeout(t)
    }
  }, [toasts])

  if (!isOpen) return null

  return (
    <div className="fixed bottom-20 left-1/2 z-[9999] flex -translate-x-1/2 flex-col gap-2">
      {toasts.map((toast) => {
        const variant: ToastVariant = (toast.type as ToastVariant) ?? 'default'
        const size: ToastSize = toast.size ?? 'desktop'
        const showIcon = variant !== 'default'
        const paddingClass =
          variant === 'default' ? defaultPadding[size] : nonDefaultPadding[size]
        return (
          <div
            key={toast.id}
            className={clsx(
              'flex items-center justify-center whitespace-pre text-center transition-all duration-300',
              paddingClass,
              colorStyles[variant],
              visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            )}
          >
            {showIcon && (
              <Icon
                id={iconMap[variant]}
                width={20}
                height={20}
                className="mr-2 flex-shrink-0"
              />
            )}
            {toast.message}
          </div>
        )
      })}
    </div>
  )
}
