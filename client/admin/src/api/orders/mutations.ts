import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { OrderStatus } from '@tookscan/types'
import {
  deleteOrder,
  manualPdf,
  orderKeys,
  patchPaymentRequest,
  postOrderMemo,
  postOrderStatus,
} from '.'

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

// 주문 상태 변경
export const usePostOrderStatus = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      orderIds,
      status,
    }: {
      orderIds: string[]
      status: OrderStatus
    }) => postOrderStatus(orderIds, status),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.all,
        type: 'all',
      })
    },
  })
}

// 결제요청
export const usePatchPaymentRequest = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => patchPaymentRequest(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.all,
        type: 'all',
      })
    },
  })
}

// 주문 취소
export const useDeleteOrder = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (orderIds: string[]) => deleteOrder(orderIds),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.all,
        type: 'all',
      })
    },
  })
}

// pdf 수동 업로드
export const useManualPdf = (orderId: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      documentId,
      files,
    }: {
      documentId: string
      files: File[]
    }) => manualPdf(documentId, files),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.detail(orderId),
        type: 'all',
      })
    },
  })
}
