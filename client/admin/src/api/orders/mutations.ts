import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { OrderStatus } from '@tookscan/types'
import type {
  OrderPatchUserInfoPayload,
  PostPaymentInfoPayload,
  RealDocument,
} from '.'
import {
  deleteOrder,
  manualPdf,
  orderKeys,
  patchOrderUserInfo,
  patchPaymentRequest,
  patchTracking,
  postCompanyArrived,
  postOrderMemo,
  postOrderStatus,
  postPaymentInfo,
  postRecoveryCompleted,
  putDocuments,
  sendPDF,
  sendBulkPDF,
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
// 일괄 업체 도착
export const usePostCompanyArrived = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (orderIds: string[]) => postCompanyArrived(orderIds),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.all,
        type: 'all',
      })
    },
  })
}
// 일괄 복원 완료
export const usePostRecoveryCompleted = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (orderIds: string[]) => postRecoveryCompleted(orderIds),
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
export const useManualPdf = () => {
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
        queryKey: orderKeys.all,
        type: 'all',
      })
    },
  })
}

// PDF 전송
export const useSendPDF = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => sendPDF(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.all,
        type: 'all',
      })
    },
  })
}

// 운송장 등록
export const usePatchTracking = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: { delivery_id: string; tracking_number: string }) =>
      patchTracking(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.all,
        type: 'all',
      })
    },
  })
}

// 주문자 정보 수정
export const usePatchOrderUserInfo = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: {
      delivery_id: string
      payload: OrderPatchUserInfoPayload
    }) => patchOrderUserInfo(payload.delivery_id, payload.payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.all,
        type: 'all',
      })
    },
  })
}

// 결제 정보 등록
export const usePostPaymentInfo = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: PostPaymentInfoPayload) => postPaymentInfo(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.all,
        type: 'all',
      })
    },
  })
}

// 주문 상품 수정
export const usePutDocuments = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: {
      orderId: string
      documents: RealDocument[]
      isOneDayScan: boolean
      delivery_price: number
    }) =>
      putDocuments(
        payload.orderId,
        payload.documents,
        payload.isOneDayScan,
        payload.delivery_price
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.all,
        type: 'all',
      })
    },
  })
}

// 일괄 메일 전송
export const useSendBulkPDF = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (orderIds: string[]) => sendBulkPDF(orderIds),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.all,
        type: 'all',
      })
    },
  })
}
