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
  findPassword,
  findSerialId,
  postLogin,
  sendAuthCode,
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

export const useSendAuthCodeMutation = () => {
  const { showToast } = useToast()
  return useMutation<
    SendAuthCodeRes,
    ErrorRes,
    { username: string; phone: string }
  >({
    mutationKey: ['sendAuthCode'],
    mutationFn: ({ username, phone }) => sendAuthCode(username, phone),
    onSuccess: () => {
      showToast('인증번호가 발송되었습니다.', 'success', 'check')
    },
    onError: (err) => {
      showToast(
        err.error?.message ?? '알 수 없는 오류가 발생했습니다.',
        'error',
        'warning-2'
      )
      throw err
    },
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
        'error',
        'warning-2'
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
        'error',
        'warning-2'
      )
      throw err
    },
  })
}

export const useVerifyAuthCodeMutation = () => {
  const { showToast } = useToast()
  return useMutation<
    VerifyAuthCodeRes,
    ErrorRes,
    { phone: string; verificationCode: string }
  >({
    mutationKey: ['verifyAuthCode'],
    mutationFn: (data) => verifyAuthCode(data.phone, data.verificationCode),
    onSuccess: () => {
      showToast('인증이 완료되었습니다.', 'success', 'check')
    },
    onError: (err) => {
      showToast(
        err.error?.message ?? '알 수 없는 오류가 발생했습니다.',
        'error',
        'warning-2'
      )
    },
  })
}
