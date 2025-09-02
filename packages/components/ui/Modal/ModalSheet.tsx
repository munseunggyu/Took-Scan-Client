'use client'

import { useModal } from '@tookscan/hooks'
import clsx from 'clsx'
import { useEffect } from 'react'

export const ModalSheet = () => {
  const { isOpen, content, closeModal, isFullScreen } = useModal()

  // Escape 키를 눌렀을 때 모달을 닫기 위한 이벤트 리스너
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [closeModal])

  // 모달이 열릴 때 body의 스크롤을 막기 위한 처리
  useEffect(() => {
    let scrollY = 0
    if (isOpen) {
      scrollY = window.scrollY
      document.body.style.position = 'fixed'
      document.body.style.top = `-${scrollY}px`
      document.body.style.left = '0'
      document.body.style.right = '0'
      document.body.style.width = '100%'
    } else {
      const top = document.body.style.top
      document.body.removeAttribute('style')
      if (top) window.scrollTo(0, Math.abs(parseInt(top)))
    }
    return () => {
      const top = document.body.style.top
      document.body.removeAttribute('style')
      if (top) window.scrollTo(0, Math.abs(parseInt(top)))
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className={clsx(
        'fixed inset-0 z-[9999] flex items-center justify-center'
      )}
      onClick={closeModal}
    >
      <div
        className={clsx(
          'relative w-full bg-white',
          'shadow-xl transition-transform duration-300',
          isFullScreen ? 'h-[100vh]' : 'mx-[1rem] max-w-[32rem] rounded-lg p-6'
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {content}
      </div>
    </div>
  )
}
