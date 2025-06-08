'use client'

import { useEffect, useState } from 'react'

function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
}

export function useVerificationTimer() {
  const [verificationTimer, setVerificationTimer] = useState(0)
  const [isVerificationExpired, setIsVerificationExpired] = useState(false)
  const [isTimerActive, setIsTimerActive] = useState(false)

  useEffect(() => {
    let timer: NodeJS.Timeout
    if (verificationTimer > 0 && isTimerActive) {
      timer = setTimeout(
        () => setVerificationTimer(verificationTimer - 1),
        1000
      )
    } else if (verificationTimer === 0 && isTimerActive) {
      // 타이머가 활성화된 상태에서 0이 되면 만료
      setIsVerificationExpired(true)
      setIsTimerActive(false)
    }
    return () => clearTimeout(timer)
  }, [verificationTimer, isTimerActive])

  const startTimer = (seconds: number) => {
    setVerificationTimer(seconds)
    setIsVerificationExpired(false)
    setIsTimerActive(true)
  }

  const resetTimer = () => {
    setVerificationTimer(0)
    setIsVerificationExpired(false)
    setIsTimerActive(false)
  }

  return {
    verificationTimer: formatTime(verificationTimer),
    isVerificationExpired,
    startTimer,
    resetTimer,
  }
}
