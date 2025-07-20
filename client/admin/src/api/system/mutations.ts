import { useMutation } from '@tanstack/react-query'
import type { ErrorRes } from '@tookscan/types'
import type { UpdatePasswordRequest } from '.'
import { updatePassword, validatePDF } from '.'

export const useValidatePDF = () => {
  return useMutation({ mutationFn: validatePDF })
}

export const useUpdatePassword = () => {
  return useMutation<unknown, ErrorRes, UpdatePasswordRequest>({
    mutationFn: updatePassword,
  })
}
