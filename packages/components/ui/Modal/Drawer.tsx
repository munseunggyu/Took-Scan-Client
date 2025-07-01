'use client'

import { useDrawer } from '@tookscan/hooks/useDrawer'
import clsx from 'clsx'
import { useEffect, useState } from 'react'

interface DrawerProps {
  width?: string
  showBackdrop?: boolean
  closeOnBackdropClick?: boolean
  ariaLabel?: string
}

export function Drawer({
  width = '320px',
  showBackdrop = true,
  closeOnBackdropClick = true,
  ariaLabel = '드로어',
}: DrawerProps) {
  const { isOpen, content, close } = useDrawer()
  const [isAnimating, setIsAnimating] = useState(false)

  // Escape 키를 눌렀을 때 드로어를 닫기 위한 이벤트 리스너
  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onEsc)
    return () => window.removeEventListener('keydown', onEsc)
  }, [close])

  // 드로어가 열릴 때 body의 스크롤을 막기 위한 처리
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      setIsAnimating(true)
    } else {
      setIsAnimating(false)
      // 애니메이션이 끝난 후 스크롤 복원
      const timer = setTimeout(() => {
        document.body.style.overflow = ''
      }, 300)
      return () => clearTimeout(timer)
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen && !isAnimating) return null

  return (
    <div
      className={clsx(
        'fixed inset-0 z-[9999] transition-opacity duration-300',
        showBackdrop
          ? isOpen
            ? 'bg-black bg-opacity-50 backdrop-blur-sm'
            : 'bg-transparent'
          : 'pointer-events-none'
      )}
      onClick={closeOnBackdropClick ? close : undefined}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
    >
      <div
        className={clsx(
          'absolute top-0 h-full bg-white shadow-[4px_0_24px_rgba(0,0,0,0.2)]',
          'right-0 overflow-hidden transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-x-0 transform' : 'translate-x-full transform'
        )}
        style={{ width }}
        onClick={(e) => e.stopPropagation()}
        role="document"
        tabIndex={-1}
      >
        {content}
      </div>
    </div>
  )
}
