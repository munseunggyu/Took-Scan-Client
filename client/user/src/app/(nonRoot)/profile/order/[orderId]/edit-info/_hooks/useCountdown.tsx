import { useCallback, useEffect, useState } from 'react'

export function useCountdown() {
  const [cooldownTime, setCooldownTime] = useState(0)
  const [isDisabled, setIsDisabled] = useState(false)

  const startCooldown = useCallback((seconds: number) => {
    setCooldownTime(seconds)
    setIsDisabled(true)
  }, [])

  // Handle countdown timer
  useEffect(() => {
    let timer: NodeJS.Timeout

    if (cooldownTime > 0) {
      timer = setInterval(() => {
        setCooldownTime((prev) => {
          if (prev <= 1) {
            setIsDisabled(false)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => {
      if (timer) clearInterval(timer)
    }
  }, [cooldownTime])

  return {
    cooldownTime,
    isDisabled,
    startCooldown,
  }
}
