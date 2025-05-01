// hooks/useConfirmOnBack.tsx
import { useAsyncConfirmDialog } from '@tookscan/components'
import { useCallback, useEffect, useRef } from 'react'

/**
 * 특정 step일 때 브라우저 뒤로가기(popstate)를 가로채
 * 확인 다이얼로그를 띄워주는 훅
 * @param step 현재 단계 (예: 'Step1')
 */
export function useConfirmOnBack(step: string) {
  const { openAsyncDialog } = useAsyncConfirmDialog()
  const initialized = useRef(false)

  // 뒤로가기를 가로채 처리
  const handlePopState = useCallback(async () => {
    if (step !== 'Step1') return
    const confirmed = await openAsyncDialog('나가기', '나가시겠습니까?')
    if (!confirmed) {
      // 취소 시, 히스토리 유지
      history.pushState(null, '', '')
    } else {
      // 확인 시, 실제 뒤로가기 실행
      history.back()
    }
  }, [openAsyncDialog, step])

  // 최초 마운트 시 히스토리 스택 초기화
  useEffect(() => {
    if (!initialized.current) {
      history.pushState(null, '', '')
      initialized.current = true
    }
  }, [])

  // popstate 이벤트 등록/해제
  useEffect(() => {
    window.addEventListener('popstate', handlePopState)
    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [handlePopState])
}
