'use client'
import { Button } from '@tookscan/components'
import { useBottomSheet } from '@tookscan/hooks/useBottomSheet'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect } from 'react'
import { useExitPreventionStore } from '../../_stores/useExitPreventionStore'

export function ExitPreventionModal() {
  const router = useRouter()
  const { open, close } = useBottomSheet()
  const { showExitModal, setShowExitModal, targetPath } =
    useExitPreventionStore()

  // ESC 키로 닫기
  const handleCancel = useCallback(() => {
    setShowExitModal(false)
    close()
  }, [setShowExitModal, close])

  const handleConfirm = useCallback(() => {
    setShowExitModal(false)
    close()
    if (targetPath) {
      router.push(targetPath)
    } else {
      router.back()
    }
  }, [setShowExitModal, close, targetPath, router])

  // ESC 키 이벤트 리스너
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

  // showExitModal 상태에 따라 BottomSheet open/close
  useEffect(() => {
    if (showExitModal) {
      close()
      setTimeout(() => {
        open(
          <div className="flex w-full flex-col overflow-hidden rounded-t-[20px] bg-white p-0">
            <div className="flex w-full flex-col items-center px-0 pb-0">
              <div className="w-full rounded-[16px] bg-white px-8 py-12 shadow">
                <h1 className="mb-4 font-bold h1">
                  작성중인 주문을 중단하시겠어요?
                </h1>
                <p className="text-black-800 body2">
                  지금 화면을 벗어나게 되면 작성하신 내용이 모두 사라져서
                  <br />
                  처음부터 다시 작성해야 해요.
                </p>
              </div>
            </div>
            <div className="flex w-full flex-row gap-0 border-t border-black-100 pt-0">
              <Button
                size="md"
                type="button"
                variant="blue_shadow"
                className="w-1/2 flex-1 rounded-none py-4 font-semibold h2"
                onClick={handleCancel}
              >
                주문 계속하기
              </Button>
              <Button
                size="md"
                type="button"
                variant="primary"
                className="w-1/2 flex-1 rounded-none py-4 font-semibold h2"
                onClick={handleConfirm}
              >
                주문 중단하고 나가기
              </Button>
            </div>
          </div>
        )
      }, 0)
    } else {
      close()
    }
  }, [showExitModal, open, close, handleCancel, handleConfirm])

  // body 스크롤 제어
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

  return null
}
