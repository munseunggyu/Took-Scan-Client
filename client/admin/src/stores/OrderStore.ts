// stores/OrderStore.ts
import { create } from 'zustand'
import type { ScanStatus } from '@tookscan/types'

type OrderStore = {
  orderCount: number
  email: string
  scanStatuses: ScanStatus[] // 스캔 상태 배열 추가
  setOrderCount: (count: number) => void
  setEmail: (email: string) => void
  setScanStatuses: (statuses: ScanStatus[]) => void // 스캔 상태 업데이트 함수
}

export const useOrderStore = create<OrderStore>((set) => ({
  orderCount: 0,
  email: '',
  scanStatuses: [],
  setOrderCount: (count: number) => set({ orderCount: count }),
  setEmail: (email: string) => set({ email }),
  setScanStatuses: (statuses: ScanStatus[]) => set({ scanStatuses: statuses }),
}))
