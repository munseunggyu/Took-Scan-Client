'ues client'

import { useModal } from '@tookscan/hooks'
import { useCallback } from 'react'
import { Button } from '../Button'
import { Confirm } from './Confirm'

let dialogResolve: ((value: boolean) => void) | null = null

export const useAsyncConfirmDialog = () => {
  const { openModal, closeModal } = useModal()

  const openAsyncDialog = useCallback((title: string, description: string) => {
    // bottom 모달로 모달 변경
    openModal(
      <div>
        <Confirm title={title}>
          <div className="flex w-full gap-2">
            <p>{description}</p>
            <Button className="w-full" onClick={handleConfirm}>
              확인
            </Button>
            <Button className="w-full" onClick={handleCancel}>
              취소
            </Button>
          </div>
        </Confirm>
      </div>
    )
    return new Promise<boolean>((resolve) => {
      dialogResolve = resolve
    })
  }, [])

  const handleConfirm = useCallback(() => {
    closeModal()
    if (dialogResolve) {
      dialogResolve(true)
      dialogResolve = null
    }
  }, [])

  const handleCancel = useCallback(() => {
    closeModal()
    if (dialogResolve) {
      dialogResolve(false)
      dialogResolve = null
    }
  }, [])

  return { openAsyncDialog }
}
