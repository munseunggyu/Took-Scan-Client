import type {
  SignUpDefaultRequest,
  SignUpOAuthRequest,
  SignUpRes,
} from '@/types'
import type { UseMutationOptions } from '@tanstack/react-query'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useLastPath, useToast } from '@tookscan/hooks'
import type { ErrorRes, LoginRes } from '@tookscan/types'
import type {
  FindPasswordRes,
  FindSerialIdRes,
  SendAuthCodeRes,
  VerifyAuthCodeRes,
} from '.'
import {
  authKeys,
  checkPhoneNumberExist,
  findPassword,
  findSerialId,
  postLogin,
  sendAuthCode,
  signUpDefault,
  signUpIDCheck,
  signUpOAuth,
  updateUserDetail,
  verifyAuthCode,
} from '.'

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

export const useSendAuthCodeMutation = (
  options?: UseMutationOptions<
    SendAuthCodeRes,
    ErrorRes,
    { username: string; phone: string }
  >
) => {
  return useMutation({
    mutationFn: ({ username, phone }) => sendAuthCode(username, phone),
    ...options,
  })
}

export const useFindSerialIdMutation = () => {
  const { showToast } = useToast()
  const queryClient = useQueryClient()

  return useMutation<
    FindSerialIdRes,
    ErrorRes,
    { username: string; phone: string }
  >({
    mutationKey: ['findSerialId'],
    mutationFn: ({ username, phone }) => findSerialId(username, phone),
    onSuccess: (data) => {
      queryClient.setQueryData(authKeys.findSerialId(), data)
    },
    onError: (err) => {
      queryClient.removeQueries({ queryKey: [authKeys.findSerialId()] })
      showToast(
        err.error?.message ?? '알 수 없는 오류가 발생했습니다.',
        'error'
      )
      throw err
    },
  })
}

export const useFindPasswordMutation = (serial_id: string) => {
  const { showToast } = useToast()
  const queryClient = useQueryClient()

  return useMutation<
    FindPasswordRes,
    ErrorRes,
    { serial_id: string; phone_number: string }
  >({
    mutationKey: [authKeys.findPassword()],
    mutationFn: ({ serial_id, phone_number }) =>
      findPassword(serial_id, phone_number),
    onSuccess: (data) => {
      queryClient.setQueryData(authKeys.findPassword(), {
        ...data,
        serial_id: serial_id,
      })
    },
    onError: (err) => {
      queryClient.removeQueries({ queryKey: [authKeys.findPassword()] })
      showToast(
        err.error?.message ?? '알 수 없는 오류가 발생했습니다.',
        'error'
      )
      throw err
    },
  })
}

export const useVerifyAuthCodeMutation = (
  options?: UseMutationOptions<
    VerifyAuthCodeRes,
    ErrorRes,
    { phone: string; verificationCode: string }
  >
) => {
  return useMutation({
    mutationFn: (data) => verifyAuthCode(data.phone, data.verificationCode),
    ...options,
  })
}

export const useSignUpOAuth = () => {
  return useMutation<SignUpRes, ErrorRes, SignUpOAuthRequest>({
    mutationFn: signUpOAuth,
  })
}

export const useSignUpDefault = () => {
  return useMutation<SignUpRes, ErrorRes, SignUpDefaultRequest>({
    mutationFn: signUpDefault,
  })
}

export function useCheckSerialId() {
  return useMutation({
    mutationFn: signUpIDCheck,
  })
}

export const useCheckPhoneNumberExist = () => {
  return useMutation({ mutationFn: checkPhoneNumberExist })
}

export const useUpdateUserDetail = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: updateUserDetail,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [authKeys.detail()] })
    },
    onError: (err) => {
      throw err
    },
  })
}
