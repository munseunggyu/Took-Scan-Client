'use client'

import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { sendAuthCode, verifyAuthCode } from '../api/auth'
import type { ErrorRes, SendAuthCodeRes, VerifyAuthCodeRes } from '../types'
import { useTimer } from './useTimer'
import { useToast } from './useToast'

const AUTH_CODE_TIMEOUT = 180 // 3 minutes

export const usePhoneAuth = () => {
  const [formValues, setFormValues] = useState({
    username: '',
    phone: '',
    verificationCode: '',
  })
  const { timeLeft, startTimer, formattedTime } = useTimer(AUTH_CODE_TIMEOUT)
  const { showToast } = useToast()

  // 인증번호 요청
  const { mutateAsync: sendAuth } = useMutation<SendAuthCodeRes, ErrorRes>({
    mutationKey: ['sendAuthCode'],
    mutationFn: () => sendAuthCode(formValues.username, formValues.phone),
    onSuccess: () => {
      startTimer() // 타이머 시작
      setFormValues({ ...formValues, verificationCode: '' })
      showToast('인증번호가 발송되었습니다.', 'success', 'check')
      return true
    },
    onError: (err) => {
      showToast(
        err.error?.message ?? '알 수 없는 오류가 발생했습니다.',
        'error',
        'warning-2'
      )
      return false
    },
  })

  // 인증번호 확인
  const { mutateAsync: verifyAuth } = useMutation<VerifyAuthCodeRes, ErrorRes>({
    mutationKey: ['verifyAuthCode'],
    mutationFn: () =>
      verifyAuthCode(formValues.phone, formValues.verificationCode),
    onSuccess: (data) => {
      if (data.success) {
        showToast('인증이 완료되었습니다.', 'success', 'check')
        return true
      } else if (!data.success && data.error) {
        showToast(
          data.error?.message ?? '알 수 없는 오류가 발생했습니다.',
          'error',
          'warning-2'
        )
      }
    },
    onError: (err) => {
      showToast(
        err.error?.message ?? '알 수 없는 오류가 발생했습니다.',
        'error',
        'warning-2'
      )
      return false
    },
  })

  return {
    formValues,
    setFormValues,
    sendAuth,
    verifyAuth,
    timeLeft,
    formattedTime,
  }
}
