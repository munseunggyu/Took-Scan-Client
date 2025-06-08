'use client'

import { useEffect, useState } from 'react'

export function useCooldownTimer() {
  const [cooldownTime, setCooldownTime] = useState(0)
  const [isCooldown, setIsCooldown] = useState(false)

  useEffect(() => {
    let timer: NodeJS.Timeout
    if (cooldownTime > 0) {
      timer = setTimeout(() => setCooldownTime(cooldownTime - 1), 1000)
    } else if (isCooldown && cooldownTime === 0) {
      setIsCooldown(false)
    }
    return () => clearTimeout(timer)
  }, [cooldownTime, isCooldown])

  const startCooldown = (seconds: number) => {
    setCooldownTime(seconds)
    setIsCooldown(true)
  }

  const resetCooldown = () => {
    setCooldownTime(0)
    setIsCooldown(false)
  }

  return {
    cooldownTime,
    isCooldown,
    startCooldown,
    resetCooldown,
  }
}
