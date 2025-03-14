import { create } from 'zustand'

type OrderStore = {
  orderCount: number
  email: string
  setOrderCount: (count: number) => void
  setEmail: (email: string) => void
}

export const useOrderStore = create<OrderStore>((set) => ({
  orderCount: 0,
  email: '',
  setOrderCount: (count: number) => set({ orderCount: count }),
  setEmail: (email: string) => set({ email }),
}))
