import { useMutation, useQueryClient } from '@tanstack/react-query'
import { orderKeys, postOrderMemo } from '.'

// mutations
export const usePostOrderMemo = (orderId: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      orderId,
      content,
      isAsInProgress,
    }: {
      orderId: string
      content: string
      isAsInProgress: boolean
    }) => postOrderMemo(orderId, content, isAsInProgress),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: orderKeys.detail(orderId) })
    },
  })
}
