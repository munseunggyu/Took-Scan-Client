import type { OrderSearchType } from '@/api/orders'
import type { Direction } from '@/types'
import { create } from 'zustand'

const initialSearchParams: OrderSearchType = {
  page: 1,
  size: 10,
  searchQuery: '',
  startDate: undefined,
  endDate: undefined,
  searchType: 'all',
  sort: 'order-date',
  direction: 'DESC',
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
