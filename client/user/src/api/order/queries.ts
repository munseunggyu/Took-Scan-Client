import { useQuery } from '@tanstack/react-query'
import { estimateOrderPrice, getOrderDetail } from './apis'
import { orderKeys } from './keys'
import type { EstimateOrderPriceRequest } from './type'

export const useOrderDetail = (orderId: string) => {
  return useQuery({
    queryKey: orderKeys.detail(orderId),
    queryFn: () => getOrderDetail(orderId),
    enabled: !!orderId,
  })
}

export const useEstimatedOrderPrice = (data: EstimateOrderPriceRequest) => {
  return useQuery({
    queryFn: () => estimateOrderPrice(data),
    queryKey: orderKeys.estimate(data),
    enabled: data.documents.length > 0,
  })
}
