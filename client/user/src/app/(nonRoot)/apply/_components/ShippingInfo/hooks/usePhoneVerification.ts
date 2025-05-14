'use client'

import { sendAuthCode, verifyAuthCode } from '@tookscan/api'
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
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const [hasShownTimeout, setHasShownTimeout] = useState(false)

  // 토스트 상태 추가
  const [toastOpen, setToastOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
    if (sendCooldown > 0) {
      const iv = setInterval(() => setSendCooldown((s) => s - 1), 1000)
      return () => clearInterval(iv)
    } else if (showVerificationInput && !isVerified && !hasShownTimeout) {
      // 쿨다운이 끝나고 아직 인증이 안된 경우 timeout 상태로 전환
      timeoutRef.current = setTimeout(() => {
        if (onFail) {
          onFail('timeout')
          setHasShownTimeout(true)
        }
      }, 1000) // 1초 후 timeout 콜백 호출
    }
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [sendCooldown, showVerificationInput, isVerified, onFail, hasShownTimeout])

  // 타임아웃 상태: 발송 후 3분 경과했고, 아직 인증 안 된 경우
  const isTimeout = showVerificationInput && sendCooldown === 0 && !isVerified

  // 인증번호 발송 버튼 3초 쿨다운
  const [isSendButtonCooldown, setIsSendButtonCooldown] = useState(false)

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
    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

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
      setToastMessage('인증번호가 전송되었습니다')
      setToastOpen(true)
      setTimeout(() => setToastOpen(false), 2000)
      setShowVerificationInput(true)
      setSendCooldown(180) // 3분 쿨다운 시작
      setVerificationCode('') // 입력칸 초기화
      setErrorMessage('') // 에러 초기화
      setHasVerified(false) // 검증 상태 초기화
      lastVerifiedCode.current = '' // 마지막 검증 코드 초기화
      setHasShownTimeout(false) // timeout 모달 표시 상태 초기화
      return res
    } catch (err) {
      setToastMessage(
        err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.'
      )
      setToastOpen(true)
      setTimeout(() => setToastOpen(false), 2000)
      throw err
    } finally {
      setIsSendingAuthCode(false)
    }
  }, [recipient, phone])

  // 인증번호 검증(버튼 클릭)
  const handleVerifyAuthCode = useCallback(async () => {
    setIsVerifyingAuth(true)
    try {
      const res = await verifyAuthCode(phone, verificationCode)
      if (res.success) {
        setIsVerified(true)
        setToastMessage('인증이 완료되었습니다.') //사용하는 곳에서 토스트 ui 추가
        setToastOpen(true)
        setTimeout(() => setToastOpen(false), 2000)
        return true
      } else if (!res.success && res.error) {
        setToastMessage(res.error?.message ?? '알 수 없는 오류가 발생했습니다.')
        setToastOpen(true)
        setTimeout(() => setToastOpen(false), 2000)
      }
      return res
    } catch (err) {
      const msg = err instanceof Error ? err.message : '인증 실패'
      setErrorMessage(msg)
      setToastMessage(msg)
      setToastOpen(true)
      setTimeout(() => setToastOpen(false), 2000)
      throw err
    } finally {
      setIsVerifyingAuth(false)
    }
  }, [phone, verificationCode])

  // 리셋
  const resetVerification = useCallback(() => {
    setIsVerified(false)
    setShowVerificationInput(false)
    setVerificationCode('')
    setErrorMessage('')
    setSendCooldown(0)
    setHasVerified(false)
    lastVerifiedCode.current = ''
    setHasShownTimeout(false)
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

    // 토스트 상태
    toastOpen,
    toastMessage,
    setToastOpen,
    setToastMessage,
  }
}
