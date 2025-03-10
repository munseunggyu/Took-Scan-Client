import { postChangeOrderStatus } from '@/api'
import type { RestoreSummaryRes } from '@/types/api'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export const useMutateRecovery = () => {
  const queryClient = useQueryClient()
  const POST_WAITING = 'POST_WAITING'

  const { mutateAsync } = useMutation({
    mutationFn: (ids: number[]) =>
      postChangeOrderStatus({
        order_ids: ids,
        status: POST_WAITING,
      }),
    onSuccess: (oldData) => {
      const order_ids = oldData.order_ids
      const queryCache = queryClient.getQueryCache()
      const queryKeys = queryCache.getAll().map((cache) => cache.queryKey)
      queryKeys.forEach((queryKey) => {
        if (queryKey[0] === 'delivery' && queryKey[1] === 'restoration') {
          queryClient.setQueryData(queryKey, (oldData: RestoreSummaryRes) => {
            if (!oldData) return oldData
            return {
              ...oldData,
              data: {
                ...oldData.data,
                orders: oldData.data.orders.map((order) => ({
                  ...order,
                  status: order_ids.includes(order.order_id)
                    ? POST_WAITING
                    : order.status,
                })),
              },
            }
          })
        }
      })
    },
  })

  return {
    mutateAsync,
  }
}
