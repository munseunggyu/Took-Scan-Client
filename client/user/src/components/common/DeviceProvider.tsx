'use client'

import type { ReactNode } from 'react'
import { createContext, useContext, useEffect, useState } from 'react'

interface DeviceContextType {
  isMobile: boolean
  isTablet: boolean
  isDesktop: boolean
  hasMounted: boolean
}

const DeviceContext = createContext<DeviceContextType | undefined>(undefined)

interface DeviceProviderProps {
  children: ReactNode
  initialIsMobile: boolean
}

const MOBILE_BREAKPOINT = 620
const TABLET_BREAKPOINT = 1024

export function DeviceProvider({
  children,
  initialIsMobile,
}: DeviceProviderProps) {
  const [isMobile, setIsMobile] = useState(initialIsMobile)
  const [isTablet, setIsTablet] = useState(false)
  const [hasMounted, setHasMounted] = useState(false)

  useEffect(() => {
    setHasMounted(true)

    const checkDeviceType = () => {
      const width = window.innerWidth

      if (width < MOBILE_BREAKPOINT) {
        setIsMobile(true)
        setIsTablet(false)
      } else if (width < TABLET_BREAKPOINT) {
        setIsMobile(false)
        setIsTablet(true)
      } else {
        setIsMobile(false)
        setIsTablet(false)
      }
    }

    // 초기 체크
    checkDeviceType()

    // resize 이벤트 리스너 등록
    window.addEventListener('resize', checkDeviceType)

    return () => {
      window.removeEventListener('resize', checkDeviceType)
    }
  }, [])

  const isDesktop = !isMobile && !isTablet

  return (
    <DeviceContext.Provider
      value={{
        isMobile,
        isTablet,
        isDesktop,
        hasMounted,
      }}
    >
      {children}
    </DeviceContext.Provider>
  )
}

export function useDevice() {
  const context = useContext(DeviceContext)
  if (context === undefined) {
    throw new Error('useDevice must be used within a DeviceProvider')
  }
  return context
}
