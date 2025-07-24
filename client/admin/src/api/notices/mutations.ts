import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createNotice, deleteNotice, updateNotice } from './apis'
import { noticeKeys } from './keys'
import type { CreateNoticeReqType } from './types'

export const useCreateNotice = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createNotice,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: noticeKeys.lists() })
    },
  })
}

export const useUpdateNotice = (noticeId: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: CreateNoticeReqType) => updateNotice(noticeId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: noticeKeys.detail(noticeId) })
      queryClient.invalidateQueries({ queryKey: noticeKeys.lists() })
    },
  })
}

export const useDeleteNotice = (noticeId: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => deleteNotice(noticeId),
    onSuccess: () => {
      queryClient.cancelQueries({ queryKey: noticeKeys.detail(noticeId) })
      queryClient.invalidateQueries({ queryKey: noticeKeys.lists() })
    },
  })
}
