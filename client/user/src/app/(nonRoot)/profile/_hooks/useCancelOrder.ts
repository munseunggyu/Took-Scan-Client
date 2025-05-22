import { cancelOrder } from '@/api'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export const useDeleteOrder = () => {
  const queryClient = useQueryClient()
  const { mutate } = useMutation({
    mutationFn: (orderId: string) => cancelOrder(orderId),
    mutationKey: ['order'],
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['order'],
      })
    },
    onError: (error) => {
      console.error('Order error:', error)
    },
  })

  return { mutate }
}
