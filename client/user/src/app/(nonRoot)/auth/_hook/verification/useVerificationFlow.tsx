'use client'

import type { VerifyAuthCodeRes } from '@/api/auth'
import { useSendAuthCodeMutation, useVerifyAuthCodeMutation } from '@/api/auth'
import type { MutateOptions } from '@tanstack/react-query'
import { useBottomSheet, useToast } from '@tookscan/hooks'
import type { ErrorRes } from '@tookscan/types'
import { useRouter } from 'next/navigation'
import { useRef, useState } from 'react'
import { BottomSheetModal } from '../../_components/BottomSheetModal'
import { useBlockTimer } from './useBlockTimer'
import { useCooldownTimer } from './useCooldownTimer'
import { useVerificationTimer } from './useVerificationTimer'

const MAX_ATTEMPTS = 5 // 최대 인증 시도 횟수
const COOLDOWN_TIME = 3 // 쿨다운 시간 (초 단위)
const VERIFICATION_TIME = 3 * 60 // 인증 시간 (초 단위)
const BLOCK_TIME = 30 * 60 // 블록 시간 (초 단위)

const VerificationBlockedModal = () => {
  const router = useRouter()

  return (
    <BottomSheetModal
      title="30분 뒤에 다시 시도해주세요"
      message="인증번호를 5번 연속으로 잘못 입력했어요. 보안을 위해 인증을 잠시 할 수 없어요. 30분 뒤에 다시 본인확인을 진행해주세요."
      buttons={[{ label: '홈으로 가기', onClick: () => router.push('/') }]}
    />
  )
}

export function useVerificationFlow() {
  const [sendCount, setSendCount] = useState(0)
  const [verificationError, setVerificationError] = useState('')
  const [isVerificationSent, setIsVerificationSent] = useState(false)
  const [lastBlockTime, setLastBlockTime] = useState<number | null>(null)
  const previousCodeRef = useRef<string>('')

  const { verificationTimer, isVerificationExpired, startTimer, resetTimer } =
    useVerificationTimer()
  const { countdown, isBlocked, startBlockTimer, resetBlockTimer } =
    useBlockTimer()
  const { cooldownTime, isCooldown, startCooldown, resetCooldown } =
    useCooldownTimer()

  const { showToast } = useToast()
  const router = useRouter()
  const { open: openSheet } = useBottomSheet()

  const sendVerificationMutation = useSendAuthCodeMutation({
    onSuccess: ({ data }) => {
      setSendCount(data.try_cnt)

      // 경고 모달 표시 조건 (최대 시도 횟수 - 1)
      if (data.try_cnt === MAX_ATTEMPTS - 1) {
        openSheet(
          <BottomSheetModal
            title="인증번호 재발송 기회 1번 남았어요"
            message="인증번호를 5번 연속으로 잘못 입력하면 30분간 인증을 할 수 없으니, 인증번호를 알맞게 입력해 주세요."
            buttons={[{ label: '확인' }]}
          />
        )
        return
      }

      setIsVerificationSent(true)
      startTimer(VERIFICATION_TIME) // 3분 인증 타이머
      startCooldown(COOLDOWN_TIME) // 3초 쿨다운 타이머
      setVerificationError('')
    },
    onError: (error) => {
      if (error.error.code === 42900) {
        return showToast('인증번호 발급 속도가 너무 빨라요', 'error')
      }
      if (error.error.code === 42901) {
        const currentTime = Date.now()
        setLastBlockTime(currentTime)
        startBlockTimer(BLOCK_TIME)
        openSheet(<VerificationBlockedModal />)
      }
      return showToast(error.error.message, 'error')
    },
  })

  const verifyCodeMutation = useVerifyAuthCodeMutation({
    onSuccess: () => {
      resetFlow()
    },
    onError: () => {
      setVerificationError('인증번호를 다시 확인해주세요')
    },
  })

  const resetFlow = () => {
    setIsVerificationSent(false)
    setSendCount(0)
    setLastBlockTime(null)
    resetTimer()
    resetBlockTimer()
    resetCooldown()
    setVerificationError('')
    previousCodeRef.current = ''
  }

  const sendVerification = (username: string, phone: string) => {
    // 로컬에서 블록 시간 체크
    if (lastBlockTime && sendCount >= MAX_ATTEMPTS) {
      const currentTime = Date.now()
      const timeDiff = currentTime - lastBlockTime
      const thirtyMinutesInMs = 30 * 60 * 1000 // 30분을 밀리초로

      if (timeDiff < thirtyMinutesInMs) {
        const remainingTimeInSeconds = Math.ceil(
          (thirtyMinutesInMs - timeDiff) / 1000
        )
        startBlockTimer(remainingTimeInSeconds)
        openSheet(<VerificationBlockedModal />)
        return
      }

      // 30분이 지났으면 블록 해제
      setLastBlockTime(null)
      setSendCount(0)
      resetBlockTimer()
    }

    if (isBlocked) {
      openSheet(
        <BottomSheetModal
          title="30분 뒤에 다시 시도해주세요"
          message="인증번호를 5번 연속으로 잘못 입력했어요. 보안을 위해 인증을 잠시 할 수 없어요. 30분 뒤에 다시 본인확인을 진행해주세요."
          buttons={[{ label: '홈으로 가기', onClick: () => router.push('/') }]}
        />
      )
      return
    }
    if (isCooldown) {
      return // 쿨다운 중에는 발송하지 않음
    }
    sendVerificationMutation.mutate({ username, phone })
  }

  const verifyCode = (
    data: { phone: string; verificationCode: string },
    options: MutateOptions<
      VerifyAuthCodeRes,
      ErrorRes,
      {
        phone: string
        verificationCode: string
      }
    >
  ) => {
    if (isVerificationExpired) return
    verifyCodeMutation.mutate(data, options)
  }

  const resendCode = (username: string, phone: string) => {
    // 로컬에서 블록 시간 체크
    if (lastBlockTime && sendCount >= MAX_ATTEMPTS) {
      const currentTime = Date.now()
      const timeDiff = currentTime - lastBlockTime
      const thirtyMinutesInMs = 30 * 60 * 1000

      if (timeDiff < thirtyMinutesInMs) {
        const remainingTimeInSeconds = Math.ceil(
          (thirtyMinutesInMs - timeDiff) / 1000
        )
        startBlockTimer(remainingTimeInSeconds)
        openSheet(<VerificationBlockedModal />)
        return
      } else {
        // 30분이 지났으면 블록 해제
        setLastBlockTime(null)
        setSendCount(0)
        resetBlockTimer()
      }
    }

    if (isBlocked) {
      openSheet(<VerificationBlockedModal />)
      return
    }
    if (isCooldown) {
      return // 쿨다운 중에는 재발송하지 않음
    }
    sendVerificationMutation.mutate({ username, phone })
  }

  const clearVerificationError = (currentCode: string) => {
    // 인증번호가 변경되었을 때만 에러 클리어
    if (currentCode !== previousCodeRef.current) {
      setVerificationError('')
      previousCodeRef.current = currentCode
    }
  }

  return {
    // State
    sendCount,
    maxAttempts: MAX_ATTEMPTS,
    verificationError,
    isVerificationSent,
    verificationTimer,
    isVerificationExpired,
    countdown,
    isBlocked,
    cooldownTime,
    isCooldown,

    // Actions
    sendVerification,
    verifyCode,
    resendCode,
    resetFlow,
    clearVerificationError,

    // Loading states
    isSending: sendVerificationMutation.isPending,
    isVerifying: verifyCodeMutation.isPending,
  }
}
