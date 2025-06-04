import { useMutation, useQueryClient } from '@tanstack/react-query'
import { logout, rootAuthKeys } from '.'

export const useLogout = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: rootAuthKeys.all,
      })
      window.location.href = '/'
    },
  })
}
