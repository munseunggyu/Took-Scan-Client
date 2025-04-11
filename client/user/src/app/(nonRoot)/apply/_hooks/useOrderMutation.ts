// /app/(nonRoot)/apply/_hooks/useOrderMutation.ts
'use client'

import { useMutation } from '@tanstack/react-query'
import { postOrder } from '@/api/order'
import type { OrderRequest, OrderResponse } from '@/types/api/order'

interface UseOrderMutationParams {
  onSuccess: (response: OrderResponse) => void
  onError: (error: unknown) => void
}

export function useOrderMutation({
  onSuccess,
  onError,
}: UseOrderMutationParams) {
  return useMutation<OrderResponse, unknown, OrderRequest>({
    mutationFn: (orderRequest) => postOrder(orderRequest),
    onSuccess,
    onError,
  })
}
