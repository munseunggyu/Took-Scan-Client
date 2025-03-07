import { create } from 'zustand'

interface DateState {
  sDate: string
  eDate: string
  setSDate: (date: string) => void
  setEDate: (date: string) => void
}

const formatDate = (date: Date): string => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  return `${year}-${month < 10 ? '0' + month : month}`
}

const today = new Date()
const eDateInitial = formatDate(today)

const sDateDate = new Date(today)
sDateDate.setMonth(sDateDate.getMonth() - 2)
const sDateInitial = formatDate(sDateDate)

export const useDate = create<DateState>((set) => ({
  sDate: sDateInitial,
  eDate: eDateInitial,
  setSDate: (date: string) => set({ sDate: date }),
  setEDate: (date: string) => set({ eDate: date }),
}))
