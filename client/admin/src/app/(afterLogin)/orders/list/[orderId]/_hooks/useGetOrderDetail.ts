import { getOrderDetailOverviews } from '@/api/orders/apis'
import { useQuery } from '@tanstack/react-query'

export const useGetOrderDetail = ({ orderId }: { orderId: string }) => {
  const { data, isLoading } = useQuery({
    queryKey: ['order', 'detail', orderId],
    queryFn: () => getOrderDetailOverviews(orderId),
    staleTime: 500,
  })

  return {
    data,
    isLoading,
  }
}
