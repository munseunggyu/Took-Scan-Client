'use client'

import { sendAuthCode, verifyAuthCode } from '@tookscan/api'
import { useToast } from '@tookscan/hooks'
import { useCallback, useEffect, useRef, useState } from 'react'

interface UsePhoneVerificationParams {
  recipient: string
  phone: string
  onFail?: (type: 'wrongAttempts' | 'timeout') => void
  isBlockActive?: boolean
  isModalOpen?: boolean
}

export function usePhoneVerification({
  recipient,
  phone,
  onFail,
  isBlockActive,
  isModalOpen,
}: UsePhoneVerificationParams) {
  const { showToast } = useToast()

  // 인증 상태
  const [isVerified, setIsVerified] = useState(false)
  const [showVerificationInput, setShowVerificationInput] = useState(false)

  // 입력값
  const [verificationCode, setVerificationCode] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  // 유효성 상태
  const [isPhoneValid, setIsPhoneValid] = useState(false)
  const [isVerificationValid, setIsVerificationValid] = useState(false)

  // API 호출 상태
  const [isSendingAuthCode, setIsSendingAuthCode] = useState(false)
  const [isVerifyingAuth, setIsVerifyingAuth] = useState(false)

  // 3분(180초) 쿨다운 타이머
  const [sendCooldown, setSendCooldown] = useState(0)
  useEffect(() => {
    if (sendCooldown > 0) {
      const iv = setInterval(() => setSendCooldown((s) => s - 1), 1000)
      return () => clearInterval(iv)
    }
  }, [sendCooldown])

  // 인증번호 발송 버튼 3초 쿨다운
  const [isSendButtonCooldown, setIsSendButtonCooldown] = useState(false)

  // 타임아웃 상태: 발송 후 3분 경과했고, 아직 인증 안 된 경우
  const isTimeout = showVerificationInput && sendCooldown === 0 && !isVerified

  // 전화번호 형식 유효성(숫자만 11자리)
  useEffect(() => {
    setIsPhoneValid(phone.replace(/\D/g, '').length === 11)
  }, [phone])

  // 인증번호 6자리 유효성
  useEffect(() => {
    setIsVerificationValid(verificationCode.length === 6)
  }, [verificationCode])

  // 6자리 입력 시 debounce 검증
  const debounceRef = useRef<NodeJS.Timeout | null>(null)
  const [hasVerified, setHasVerified] = useState(false)
  const lastVerifiedCode = useRef('')

  useEffect(() => {
    if (!showVerificationInput || isVerified || isTimeout || isModalOpen) return
    if (hasVerified && lastVerifiedCode.current === verificationCode) return

    // 에러 메시지 초기화
    setErrorMessage('')

    // 이전 타이머 취소
    debounceRef.current && clearTimeout(debounceRef.current)

    if (verificationCode.length === 6) {
      debounceRef.current = setTimeout(async () => {
        setIsVerifyingAuth(true)
        try {
          const res = await verifyAuthCode(phone, verificationCode)
          if (!res.success) {
            setErrorMessage('인증번호를 다시 확인해주세요.')
            // 5회째(블록 중)라면 모달 콜백
            if (onFail && isBlockActive) {
              onFail('wrongAttempts')
            }
          }
          setHasVerified(true)
          lastVerifiedCode.current = verificationCode
        } catch {
          setErrorMessage('인증번호를 다시 확인해주세요.')
          if (onFail && isBlockActive) {
            onFail('wrongAttempts')
          }
        } finally {
          setIsVerifyingAuth(false)
        }
      }, 500)
    }
  }, [
    verificationCode,
    showVerificationInput,
    isVerified,
    isTimeout,
    phone,
    onFail,
    isBlockActive,
    isModalOpen,
    hasVerified,
  ])

  // 인증번호 발송
  const handleSendAuthCode = useCallback(async () => {
    if (!recipient.trim() || !phone.trim()) return
    setIsSendingAuthCode(true)
    setIsSendButtonCooldown(true)
    setTimeout(() => setIsSendButtonCooldown(false), 3000)
    try {
      const res = await sendAuthCode(recipient, phone)
      showToast('인증번호가 전송되었습니다', 'success', 'check')
      setShowVerificationInput(true)
      setSendCooldown(180) // 3분 쿨다운 시작
      setVerificationCode('') // 입력칸 초기화
      setErrorMessage('') // 에러 초기화
      return res
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.',
        'error',
        'warning-2'
      )
      throw err
    } finally {
      setIsSendingAuthCode(false)
    }
  }, [recipient, phone, showToast])

  // 인증번호 검증(버튼 클릭)
  const handleVerifyAuthCode = useCallback(async () => {
    setIsVerifyingAuth(true)
    try {
      const res = await verifyAuthCode(phone, verificationCode)
      if (res.success) {
        setIsVerified(true)
        showToast('인증이 완료되었습니다.', 'success', 'check')
        return true
      } else if (!res.success && res.error) {
        showToast(
          res.error?.message ?? '알 수 없는 오류가 발생했습니다.',
          'error',
          'warning-2'
        )
      }
      return res
    } catch (err) {
      const msg = err instanceof Error ? err.message : '인증 실패'
      setErrorMessage(msg)
      showToast(msg, 'error', 'warning-2')
      throw err
    } finally {
      setIsVerifyingAuth(false)
    }
  }, [phone, verificationCode, showToast])

  // 리셋
  const resetVerification = useCallback(() => {
    setIsVerified(false)
    setShowVerificationInput(false)
    setVerificationCode('')
    setErrorMessage('')
    setSendCooldown(0)
    setHasVerified(false)
    lastVerifiedCode.current = ''
  }, [])

  return {
    // 상태
    isVerified,
    showVerificationInput,
    isTimeout,
    errorMessage,
    isSendButtonCooldown,

    // 값
    verificationCode,
    setVerificationCode,
    sendCooldown,

    // 유효성
    isPhoneValid,
    isVerificationValid,

    // API 상태
    isSendingAuthCode,
    isVerifyingAuth,

    // 핸들러
    handleSendAuthCode,
    handleVerifyAuthCode,
    resetVerification,
  }
}
