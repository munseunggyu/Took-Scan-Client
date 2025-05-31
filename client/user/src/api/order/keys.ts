import type { EstimateOrderPriceRequest } from './type'

export const orderKeys = {
  all: ['order'] as const,
  list: () => [...orderKeys.all, 'list'] as const,
  detail: (orderId: string) => [...orderKeys.all, 'detail', orderId] as const,
  estimate: (params: EstimateOrderPriceRequest) =>
    [...orderKeys.all, 'estimate', params] as const,
}
