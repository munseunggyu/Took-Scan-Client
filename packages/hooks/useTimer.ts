// src/hooks/useTimer.ts
import { useEffect, useState } from 'react'

/**
 * useTimer 훅
 * @param initialSeconds 초기 타이머 설정(초)
 */
export const useTimer = (initialSeconds: number) => {
  const [timeLeft, setTimeLeft] = useState(initialSeconds)

  useEffect(() => {
    if (timeLeft <= 0) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft])

  /** 타이머 초기화(리셋) */
  const reset = () => setTimeLeft(initialSeconds)

  /** 타이머 시작 */
  const startTimer = () => setTimeLeft(initialSeconds)

  /** 남은 시간 포맷팅(mm:ss) */
  const formaTime = () => {
    const minutes = Math.floor(timeLeft / 60)
    const seconds = timeLeft % 60

    const mm = String(minutes).padStart(2, '0')
    const ss = String(seconds).padStart(2, '0')

    return `${mm}:${ss}`
  }

  return {
    timeLeft,
    reset,
    startTimer,
    formattedTime: formaTime(),
    setTimeLeft,
  }
}
