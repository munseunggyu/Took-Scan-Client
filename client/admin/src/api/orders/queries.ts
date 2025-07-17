import { useQuery } from '@tanstack/react-query'
import {
  getOrderDeliverOverviews,
  getOrderDetailDocuments,
  getOrderOverviews,
  orderKeys,
} from '.'
import type { OrderSearchType } from '@/types/api'

// queries
export const useGetOrderOverviews = (params: OrderSearchType) => {
  return useQuery({
    queryKey: ['orders', 'list', params],
    queryFn: () => getOrderOverviews(params),
    staleTime: 500,
    // Remove the select to return the full response
  })
}

export const useGetOrderDetailDocuments = ({
  orderId,
}: {
  orderId?: string
}) => {
  return useQuery({
    queryKey: orderKeys.documents(orderId || ''),
    queryFn: () => getOrderDetailDocuments(orderId || ''),
    staleTime: 500,
    enabled: !!orderId,
    select: (data) => data.data,
  })
}

export const useGetOrderDeliverOverviews = ({
  orderId,
}: {
  orderId?: string
}) => {
  return useQuery({
    queryKey: orderKeys.delivery(orderId || ''),
    queryFn: () => getOrderDeliverOverviews(orderId || ''),
    staleTime: 500,
    enabled: !!orderId,
    select: (data) => data.data,
  })
}
