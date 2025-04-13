'use client'

import { sendAuthCode, verifyAuthCode } from '@tookscan/api'
import { useToast } from '@tookscan/hooks'
import { useCallback, useEffect, useState } from 'react'

interface UsePhoneVerificationParams {
  recipient: string
  phone: string
}

export function usePhoneVerification({
  recipient,
  phone,
}: UsePhoneVerificationParams) {
  const { showToast } = useToast()

  const [isVerified, setIsVerified] = useState(false)
  const [showVerificationInput, setShowVerificationInput] = useState(false)
  const [timeLeft, setTimeLeft] = useState(90)
  const [verificationCode, setVerificationCode] = useState('')
  const [isVerificationValid, setIsVerificationValid] = useState(false)
  const [isPhoneValid, setIsPhoneValid] = useState(false)
  const [isSendingAuthCode, setIsSendingAuthCode] = useState(false)
  const [isVerifyingAuth, setIsVerifyingAuth] = useState(false)

  // 전화번호 유효성 체크
  useEffect(() => {
    setIsPhoneValid(phone.replace(/\D/g, '').length === 11)
  }, [phone])

  // 인증번호 유효성 (6자리)
  useEffect(() => {
    setIsVerificationValid(verificationCode.length === 6)
  }, [verificationCode])

  // 타이머
  useEffect(() => {
    if (showVerificationInput && !isVerified && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000)
      return () => clearInterval(timer)
    }
  }, [showVerificationInput, isVerified, timeLeft])

  // 인증번호 발송
  const handleSendAuthCode = useCallback(async () => {
    if (!recipient.trim() || !phone.trim()) return
    setIsSendingAuthCode(true)
    try {
      await sendAuthCode(recipient, phone)
      showToast('인증번호가 전송되었습니다', 'success', 'check')
      setShowVerificationInput(true)
      setTimeLeft(90)
    } catch {
      showToast('인증번호 발송 실패', 'error', 'warning-2')
    } finally {
      setIsSendingAuthCode(false)
    }
  }, [phone, recipient, showToast])

  // 인증번호 확인
  const handleVerifyAuthCode = useCallback(async () => {
    setIsVerifyingAuth(true)
    try {
      const response = await verifyAuthCode(phone, verificationCode)
      if (!response.success) {
        throw new Error(response.error?.message || '인증 실패')
      }
      setIsVerified(true)
      showToast('휴대폰 인증이 완료되었습니다.', 'success', 'check')
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : '인증 실패',
        'error',
        'warning-2',
      )
      setVerificationCode('')
    } finally {
      setIsVerifyingAuth(false)
    }
  }, [phone, verificationCode, showToast])

  // 인증 상태 리셋
  const resetVerification = useCallback(() => {
    setIsVerified(false)
    setShowVerificationInput(false)
    setVerificationCode('')
    setTimeLeft(90)
  }, [])

  return {
    isVerified,
    showVerificationInput,
    timeLeft,
    verificationCode,
    setVerificationCode,
    isVerificationValid,
    isPhoneValid,
    isSendingAuthCode,
    isVerifyingAuth,
    handleSendAuthCode,
    handleVerifyAuthCode,
    resetVerification,
  }
}
