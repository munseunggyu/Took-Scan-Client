'use client'

import { useEffect, useState } from 'react'

export function useBlockTimer() {
  const [countdown, setCountdown] = useState(0)
  const [isBlocked, setIsBlocked] = useState(false)

  useEffect(() => {
    let timer: NodeJS.Timeout
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000)
    } else if (isBlocked && countdown === 0) {
      setIsBlocked(false)
    }
    return () => clearTimeout(timer)
  }, [countdown, isBlocked])

  const startBlockTimer = (seconds: number) => {
    setCountdown(seconds)
    setIsBlocked(true)
  }

  const resetBlockTimer = () => {
    setCountdown(0)
    setIsBlocked(false)
  }

  return {
    countdown,
    isBlocked,
    startBlockTimer,
    resetBlockTimer,
  }
}
