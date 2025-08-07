import type { EstimateOrderPriceRequest, GetOrderListParams } from './type'

export const orderKeys = {
  all: ['order'] as const,
  list: (params: GetOrderListParams) =>
    [...orderKeys.all, 'list', params] as const,
  detail: (orderId: string) => [...orderKeys.all, 'detail', orderId] as const,
  estimate: (params: EstimateOrderPriceRequest) =>
    [...orderKeys.all, 'estimate', params] as const,
  deliveryTracking: (orderId: string) =>
    [...orderKeys.all, 'deliveryTracking', orderId] as const,
  detailByNumber: (orderNumber: string) =>
    [...orderKeys.all, 'detailByNumber', orderNumber] as const,
}
