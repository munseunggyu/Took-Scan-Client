import { useQuery } from '@tanstack/react-query'
import { getOrderDeliverOverviews, getOrderDetailDocuments, orderKeys } from '.'

// queries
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
