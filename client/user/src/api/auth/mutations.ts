import { useMutation } from '@tanstack/react-query'
import { useLastPath, useToast } from '@tookscan/hooks'
import type { ErrorRes } from '@tookscan/types'
import type { LoginRes } from '.'
import { postLogin } from '.'

export const useLoginMutation = () => {
  const { lastPath } = useLastPath()
  const { showToast } = useToast()
  return useMutation({
    mutationFn: postLogin,
    onSuccess: (data: LoginRes) => {
      if (data.success && !data.error) {
        window.location.href = lastPath || '/apply'
      }
    },
    onError: (error: ErrorRes) => {
      showToast(error.error.message, 'error')
    },
  })
}
