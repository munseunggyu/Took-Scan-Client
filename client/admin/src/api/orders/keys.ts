import type { OrderSearchType } from './types'

// keys
export const orderKeys = {
  all: ['order'] as const,
  detail: (orderId: string) => [...orderKeys.all, 'detail', orderId] as const,
  delivery: (orderId?: string) =>
    [...orderKeys.all, 'detail', 'delivery', orderId || ''] as const,
  list: (params: OrderSearchType) =>
    [...orderKeys.all, 'list', params] as const,
}
