'use client'

import clsx from 'clsx'
import { useEffect } from 'react'
import { useModal } from '../../../hooks'

export const ModalSheet = () => {
  const { isOpen, content, closeModal } = useModal()

  // Escape 키를 눌렀을 때 모달을 닫기 위한 이벤트 리스너
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [closeModal])

  // 모달이 열릴 때 body의 스크롤을 막기 위한 처리
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className={clsx(
        'fixed inset-0 z-[9999] flex items-center justify-center',
        'bg-black bg-opacity-50 backdrop-blur-sm'
      )}
      onClick={closeModal}
    >
      <div
        className={clsx(
          'relative mx-[1rem] max-h-[50rem] w-full max-w-[32rem] rounded-lg bg-white p-6',
          'shadow-xl transition-transform duration-300'
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {content}
      </div>
    </div>
  )
}
