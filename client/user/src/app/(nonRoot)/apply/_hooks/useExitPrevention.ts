'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { useExitPreventionStore } from '../_stores/useExitPreventionStore'

export function useExitPrevention(isLoggedIn: boolean) {
  const pathname = usePathname()
  const { setShowExitModal } = useExitPreventionStore()

  useEffect(() => {
    // 로그인한 상태에서만 이탈 방지 기능 활성화
    if (!isLoggedIn) return

    if (pathname !== '/apply') return

    // 브라우저 뒤로가기 버튼 이벤트 처리
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = ''
      return ''
    }

    // 브라우저 뒤로가기 이벤트 리스너 등록
    window.addEventListener('beforeunload', handleBeforeUnload)

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [isLoggedIn, pathname, setShowExitModal])
}
