// /app/(nonRoot)/apply/_hooks/useOrderMutation.ts
'use client'

import type { OrderRequest } from '@/api/order'
import { postOrder } from '@/api/order'
import { useMutation } from '@tanstack/react-query'

interface OrderResponse {
  success: boolean
  data: {
    order_id: string
    order_number: string
  }
  error?: {
    code: number
    message: string
  }
}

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
