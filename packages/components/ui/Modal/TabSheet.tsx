'use client'

import clsx from 'clsx'
import type { PropsWithChildren } from 'react'
import { useEffect } from 'react'
import { useBottomSheet } from '../../../../packages/hooks/useBottomSheet'

export function TabSheet({}: PropsWithChildren) {
  const { isOpen, content, close } = useBottomSheet()

  // Escape, scroll lock 등 로직 동일
  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onEsc)
    return () => window.removeEventListener('keydown', onEsc)
  }, [close])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[9999] bg-black bg-opacity-50 backdrop-blur-sm"
      onClick={close}
    >
      <div
        className={clsx(
          'absolute bottom-0 left-0 right-0 w-full bg-white shadow-[0_-4px_24px_rgba(0,0,0,0.2)]',
          'rounded-t-[40px] overflow-hidden p-0'
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {content}
      </div>
    </div>
  )
}
