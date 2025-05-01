'use client'

import { Button, Confirm } from '@tookscan/components'
import clsx from 'clsx'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useExitPreventionStore } from '../../_stores/useExitPreventionStore'

export function ExitPreventionModal() {
  const router = useRouter()
  const { showExitModal, setShowExitModal, targetPath } =
    useExitPreventionStore()

  const handleConfirm = () => {
    setShowExitModal(false)

    if (targetPath) {
      router.push(targetPath)
    } else {
      router.back()
    }
  }

  const handleCancel = () => {
    setShowExitModal(false)
  }

  // Escape 키를 눌렀을 때 모달을 닫기 위한 이벤트 리스너
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleCancel()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [handleCancel])

  // 모달이 열릴 때 body의 스크롤을 막기 위한 처리
  useEffect(() => {
    if (showExitModal) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [showExitModal])

  if (!showExitModal) return null

  return (
    <div
      className={clsx(
        'fixed inset-0 z-[9999] flex items-center justify-center',
        'bg-black bg-opacity-50 backdrop-blur-sm'
      )}
      onClick={handleCancel}
    >
      <div
        className={clsx(
          'relative w-full bg-white',
          'shadow-xl transition-transform duration-300',
          'mx-[1rem] max-w-[32rem] rounded-lg p-6'
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <Confirm title="나가기">
          <div className="flex w-full gap-2">
            <p>나가시겠습니까?</p>
            <Button className="w-full" onClick={handleConfirm}>
              확인
            </Button>
            <Button className="w-full" onClick={handleCancel}>
              취소
            </Button>
          </div>
        </Confirm>
      </div>
    </div>
  )
}
