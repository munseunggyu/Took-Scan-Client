// usePurchaseTransition.ts
'use client'

import { useEffect, useState } from 'react'
import debounce from 'lodash/debounce'

export function usePurchaseTransition(
  step: string,
  isDropdownOpen: boolean,
  setIsDropdownOpen: (val: boolean) => void,
) {
  const [transitionState, setTransitionState] = useState<
    'entering' | 'entered' | 'exiting'
  >('entered')

  // step 전환 시 애니메이션
  useEffect(() => {
    if (transitionState === 'exiting') return
    setTransitionState('entering')
    const timeout = setTimeout(() => setTransitionState('entered'), 100)
    return () => clearTimeout(timeout)
  }, [step, transitionState])

  // 윈도우 리사이즈 시 드롭다운 닫기
  useEffect(() => {
    const handleResize = debounce(() => {
      if (window.innerWidth >= 1024) {
        setIsDropdownOpen(false)
      }
    }, 300)
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      handleResize.cancel()
    }
  }, [setIsDropdownOpen])

  return { transitionState }
}
