import type { UseMutationOptions } from '@tanstack/react-query'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { ErrorRes } from '@tookscan/types'
import {
  applyCoupon,
  cancelOrder,
  updateOrderHistory,
  updateOrderInfo,
} from './apis'
import { orderKeys } from './keys'
import type {
  ApplyCouponRes,
  UpdateOrderHistoryRequest,
  UpdateOrderInfoRequest,
} from './type'

export const useUpdateOrderHistory = (
  orderId: string,
  options?: UseMutationOptions<unknown, ErrorRes, UpdateOrderHistoryRequest>
) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data) => updateOrderHistory(orderId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: orderKeys.detail(orderId) })
    },
    ...options,
  })
}

export const useCancelOrder = (
  options?: UseMutationOptions<unknown, ErrorRes, string>
) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: cancelOrder,
    ...options,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: orderKeys.all })
    },
  })
}

export const useUpdateOrderInfo = (
  orderId: string,
  options?: UseMutationOptions<unknown, ErrorRes, UpdateOrderInfoRequest>
) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data) => updateOrderInfo(orderId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: orderKeys.detail(orderId) })
    },
    ...options,
  })
}

export const useApplyCoupon = (
  options?: UseMutationOptions<ApplyCouponRes, ErrorRes, string>
) => {
  return useMutation({
    mutationFn: applyCoupon,
    ...options,
  })
}
