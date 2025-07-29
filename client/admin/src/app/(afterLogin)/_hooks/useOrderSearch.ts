import type { Direction } from '@/types'
import type { OrderSearchType } from '@/types/api'
import { formatDate } from '@tookscan/components'
import { create } from 'zustand'
const startDate = formatDate(
  new Date(new Date().setMonth(new Date().getMonth() - 1))
)
const endDate = formatDate(new Date())

const initialSearchParams: OrderSearchType = {
  page: 1,
  size: 10,
  searchQuery: '',
  startDate: undefined,
  endDate: undefined,
  searchType: 'all',
  sort: 'order-date',
  direction: 'ASC',
}

interface OrderSearchTypeState {
  searchParams: OrderSearchType
  setSearchParams: (params: Partial<OrderSearchType>) => void
  onChangeSort: (sortType: string, direction: Direction) => void
  reset: () => void
}

export const orderSearchParams = create<OrderSearchTypeState>((set) => ({
  searchParams: initialSearchParams,
  setSearchParams: (params) =>
    set((state) => ({
      searchParams: { ...state.searchParams, ...params },
    })),
  onChangeSort: (sortType, direction) =>
    set((state) => {
      return {
        searchParams: {
          ...state.searchParams,
          sort: sortType,
          direction,
        },
      }
    }),
  reset: () =>
    set(() => {
      return {
        searchParams: initialSearchParams,
      }
    }),
}))
