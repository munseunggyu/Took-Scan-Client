'use client'

import { useEffect } from 'react'

export default function VhScript() {
  useEffect(() => {
    let raf = 0
    const setVh = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const h = window.visualViewport?.height ?? window.innerHeight
        document.documentElement.style.setProperty('--vh', `${h * 0.01}px`)
      })
    }
    setVh()
    window.addEventListener('resize', setVh)
    window.addEventListener('orientationchange', setVh)
    window.visualViewport?.addEventListener('resize', setVh)
    window.visualViewport?.addEventListener('scroll', setVh)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', setVh)
      window.removeEventListener('orientationchange', setVh)
      window.visualViewport?.removeEventListener('resize', setVh)
      window.visualViewport?.removeEventListener('scroll', setVh)
    }
  }, [])

  return null
}
