'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { useLastPath } from '../../hooks/useLastPath'

export const PathSheet = () => {
  const { setLastPath } = useLastPath()

  const pathname = usePathname()
  useEffect(() => {
    if (pathname && pathname !== '/auth/login') {
      setLastPath(pathname)
    }
  }, [pathname])

  return null
}
