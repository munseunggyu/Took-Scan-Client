import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { OrderStatus } from '@tookscan/types'
import type {
  OrderOverViewRes,
  OrderPatchUserInfoPayload,
  PostPaymentInfoPayload,
  RealDocument,
} from '.'
import {
  cancelPayment,
  deleteOrder,
  deletePdf,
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
  sendBulkPDF,
  sendPDF,
} from '.'

// 낙관적 업데이트를 위한 헬퍼 함수들
const updateOrderStatusOptimistically = (
  oldData: OrderOverViewRes | undefined,
  orderIds: string[],
  newStatus: OrderStatus
): OrderOverViewRes | undefined => {
  if (!oldData?.data?.orders) return oldData

  return {
    ...oldData,
    data: {
      ...oldData.data,
      orders: oldData.data.orders.map((order) =>
        orderIds.includes(order.order_id)
          ? { ...order, order_status: newStatus }
          : order
      ),
    },
  }
}

const removeOrdersOptimistically = (
  oldData: OrderOverViewRes | undefined,
  orderIds: string[]
): OrderOverViewRes | undefined => {
  if (!oldData?.data?.orders) return oldData

  const filteredOrders = oldData.data.orders.filter(
    (order) => !orderIds.includes(order.order_id)
  )

  return {
    ...oldData,
    data: {
      ...oldData.data,
      orders: filteredOrders,
      page_info: {
        ...oldData.data.page_info,
        total_item: oldData.data.page_info.total_item - orderIds.length,
      },
    },
  }
}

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
    onError: (err) => {
      console.error(err)
      throw err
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
    onMutate: async ({ orderIds, status }) => {
      // 진행 중인 쿼리 취소
      await queryClient.cancelQueries({ queryKey: orderKeys.all })

      // 이전 데이터 백업
      const previousData = queryClient.getQueryData(orderKeys.all)

      // 낙관적 업데이트
      queryClient.setQueryData(orderKeys.all, (old: unknown) =>
        updateOrderStatusOptimistically(
          old as OrderOverViewRes,
          orderIds,
          status
        )
      )

      return { previousData }
    },
    onError: (err, variables, context) => {
      // 에러 시 이전 데이터로 롤백
      if (context?.previousData) {
        queryClient.setQueryData(orderKeys.all, context.previousData)
      }
    },
    onSettled: () => {
      // 성공/실패 관계없이 리페칭
      queryClient.invalidateQueries({ queryKey: orderKeys.all })
    },
  })
}

// 일괄 업체 도착 (낙관적 업데이트 적용)
export const usePostCompanyArrived = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (orderIds: string[]) => postCompanyArrived(orderIds),
    onMutate: async (orderIds) => {
      // 진행 중인 쿼리 취소
      await queryClient.cancelQueries({ queryKey: orderKeys.all })

      // 이전 데이터 백업
      const previousData = queryClient.getQueryData(orderKeys.all)

      // 낙관적 업데이트 - 업체 도착 상태로 변경
      queryClient.setQueryData(orderKeys.all, (old: unknown) =>
        updateOrderStatusOptimistically(
          old as OrderOverViewRes,
          orderIds,
          'COMPANY_ARRIVED'
        )
      )

      return { previousData }
    },
    onError: (err, orderIds, context) => {
      // 에러 시 이전 데이터로 롤백
      if (context?.previousData) {
        queryClient.setQueryData(orderKeys.all, context.previousData)
      }
    },
    onSettled: () => {
      // 성공/실패 관계없이 리페칭
      queryClient.invalidateQueries({ queryKey: orderKeys.all })
    },
  })
}

// 일괄 복원 완료 (낙관적 업데이트 적용)
export const usePostRecoveryCompleted = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (orderIds: string[]) => postRecoveryCompleted(orderIds),
    onMutate: async (orderIds) => {
      // 진행 중인 쿼리 취소
      await queryClient.cancelQueries({ queryKey: orderKeys.all })

      // 이전 데이터 백업
      const previousData = queryClient.getQueryData(orderKeys.all)

      // 낙관적 업데이트 - 택배 대기 상태로 변경
      queryClient.setQueryData(orderKeys.all, (old: unknown) =>
        updateOrderStatusOptimistically(
          old as OrderOverViewRes,
          orderIds,
          'POST_WAITING'
        )
      )

      return { previousData }
    },
    onError: (err, orderIds, context) => {
      // 에러 시 이전 데이터로 롤백
      if (context?.previousData) {
        queryClient.setQueryData(orderKeys.all, context.previousData)
      }
    },
    onSettled: () => {
      // 성공/실패 관계없이 리페칭
      queryClient.invalidateQueries({ queryKey: orderKeys.all })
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

// 주문 취소 (낙관적 업데이트 적용)
export const useDeleteOrder = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (orderIds: string[]) => deleteOrder(orderIds),
    onMutate: async (orderIds) => {
      // 진행 중인 쿼리 취소
      await queryClient.cancelQueries({ queryKey: orderKeys.all })

      // 이전 데이터 백업
      const previousData = queryClient.getQueryData(orderKeys.all)

      // 낙관적 업데이트 - 주문 목록에서 제거
      queryClient.setQueryData(orderKeys.all, (old: unknown) =>
        removeOrdersOptimistically(old as OrderOverViewRes, orderIds)
      )

      return { previousData }
    },
    onError: (err, orderIds, context) => {
      // 에러 시 이전 데이터로 롤백
      if (context?.previousData) {
        queryClient.setQueryData(orderKeys.all, context.previousData)
      }
    },
    onSettled: () => {
      // 성공/실패 관계없이 리페칭
      queryClient.invalidateQueries({ queryKey: orderKeys.all })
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
    onError: (err) => {
      console.error(err)
      throw err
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
  return useMutation({
    mutationFn: (payload: {
      delivery_id: string
      payload: OrderPatchUserInfoPayload
    }) => patchOrderUserInfo(payload.delivery_id, payload.payload),
    onError: (err) => {
      console.error(err)
      throw err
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
    onError: (err) => {
      console.error(err)
      throw err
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

export const useDeletePdf = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (pdfId: string) => deletePdf(pdfId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.all,
        type: 'all',
      })
    },
    onError: (err) => {
      console.error(err)
      throw err
    },
  })
}

// 결제 취소
export const useCancelPayment = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (orderId: string) => cancelPayment(orderId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.all,
        type: 'all',
      })
    },
    onError: (err) => {
      console.error(err)
      throw err
    },
  })
}
