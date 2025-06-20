'use client'

import type { Toast } from '@tookscan/hooks'
import { useEffect, useState } from 'react'
import { cn } from '../utils/cn'
import { Icon } from './Icon'

interface ToastItemProps {
  toast: Toast
}

export function Toast({ toast }: ToastItemProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // 마운트 시 애니메이션
    const timer = setTimeout(() => setIsVisible(true), 10)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className={cn(
        // 기본 스타일
        'relative flex transform items-center gap-2 text-white/90 shadow-[0px_8px_8px_0px_rgba(0,0,0,0.08)] transition-all duration-300 ease-in-out',

        // 반응형 크기 및 레이아웃 (모바일 / PC)
        'mx-auto w-full max-w-xs lg:max-w-md',
        'px-3 py-[10px] lg:px-4 lg:py-[14px]',

        // 타입별 조건부 스타일
        {
          'rounded-[100px] px-8 lg:px-[38px]': toast.type === 'default',
          'rounded-lg px-3 opacity-50 lg:px-4': toast.type !== 'default',

          'bg-[rgba(0,168,86,0.90)]': toast.type === 'success',
          'bg-error': toast.type === 'error',
          'bg-black/90': toast.type === 'info',
          'bg-black/60': toast.type === 'default',
        },

        // 애니메이션 상태
        isVisible ? 'translate-y-0' : 'translate-y-full opacity-0'
      )}
    >
      {toast.type !== 'default' && (
        <Icon
          id="infoCircle"
          className="h-4 w-4 flex-shrink-0 text-white/90 lg:h-5 lg:w-5"
        />
      )}
      <div className="body2 whitespace-pre-wrap text-center">
        {toast.message}
      </div>
    </div>
  )
}
