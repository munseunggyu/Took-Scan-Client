'use client'
import { create } from 'zustand'

interface IsMobileStore {
  isLargeScreen: boolean
  setIsLargeScreen: (value: boolean) => void
}

const useIsMobileStore = create<IsMobileStore>((set) => ({
  isLargeScreen: false,
  setIsLargeScreen: (value) => set({ isLargeScreen: value }),
}))

// 전역 이벤트 리스너 설정
if (typeof window !== 'undefined') {
  const checkScreenSize = () => {
    useIsMobileStore.getState().setIsLargeScreen(window.innerWidth >= 1024)
  }

  // 초기 체크
  checkScreenSize()

  // resize 이벤트 리스너 등록
  window.addEventListener('resize', checkScreenSize)
}

export const useIsMobile = () => {
  const isLargeScreen = useIsMobileStore((state) => state.isLargeScreen)
  const topHeightSize = isLargeScreen ? 'h-[5rem]' : 'h-[4rem]'

  return {
    isLargeScreen,
    topHeightSize,
  }
}
