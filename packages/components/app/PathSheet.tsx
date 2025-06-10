'use client'

import { useLastPath } from '@tookscan/hooks'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

export const PathSheet = () => {
  const { setLastPath } = useLastPath()
  const pathname = usePathname()

  useEffect(() => {
    if (
      pathname &&
      !pathname.startsWith('/auth') &&
      !pathname.startsWith('/join')
    ) {
      setLastPath(pathname)
    }
  }, [pathname, setLastPath])

  return null
}
