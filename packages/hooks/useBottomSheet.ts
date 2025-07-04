import type { ReactNode } from 'react'
import { create } from 'zustand'

// useBottomSheet로 띄우는 바텀시트는 z-[100000] 이상의 z-index로 렌더링해야 WithdrawModal 등 다른 모달보다 항상 위에 뜹니다.
// 예시: <div className="fixed inset-0 z-[100000] ..."> ... </div>

// 실제 바텀시트 렌더링 컴포넌트에서 위 z-index를 적용하세요.

type BottomSheetState = {
  isOpen: boolean
  content: ReactNode | null
  open: (c: ReactNode) => void
  close: () => void
}

export const useBottomSheet = create<BottomSheetState>((set) => ({
  isOpen: false,
  content: null,
  open: (content) => {
    set(() => ({ isOpen: true, content }))
  },
  close: () => {
    set(() => ({ isOpen: false, content: null }))
  },
}))
