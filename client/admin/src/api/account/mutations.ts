import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { DetailCustomer } from '.'
import { deleteUser, putUserDetail } from '.'
import { accountKeys } from './keys'

export const useUpdateUserDetail = (userId: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (userData: DetailCustomer) => putUserDetail(userId, userData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: accountKeys.all })
    },
  })
}

export const useDeleteUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: accountKeys.all })
    },
  })
}
