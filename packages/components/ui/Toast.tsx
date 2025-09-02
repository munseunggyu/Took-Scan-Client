'use client'

import type { Toast } from '@tookscan/hooks'
import { useEffect, useState } from 'react'
import { cn } from '../utils/cn'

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

  const hasLineBreak =
    toast.message.includes('\n') || toast.message.includes('<br>')

  return (
    <div
      className={cn(
        // 기본 스타일
        'relative flex transform items-center gap-2 text-white/90 shadow-[0px_8px_8px_0px_rgba(0,0,0,0.08)] transition-all duration-300 ease-in-out',

        // 반응형 크기 및 레이아웃 (모바일 / PC)
        'w-fit',
        'p-3',

        // 모든 타입을 동일한 스타일로 통일
        'rounded-[100px] px-8',
        'bg-black/60', // 모든 타입을 default 스타일로 통일

        // 애니메이션 상태
        isVisible ? 'translate-y-0' : 'translate-y-full opacity-0'
      )}
    >
      <div
        className="body2 whitespace-nowrap text-center"
        dangerouslySetInnerHTML={{
          __html: toast.message.replace(/\n/g, '<br/>'),
        }}
      />
    </div>
  )
}
