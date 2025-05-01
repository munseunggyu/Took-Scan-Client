'use client'

import { useExitPreventionStore } from '@/app/(nonRoot)/apply/_stores/useExitPreventionStore'
import { useAuth } from '@tookscan/hooks'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type React from 'react'

interface NavigationLinkProps {
  href: string
  className?: string
  children: React.ReactNode
  onClick?: () => void
}

export function NavigationLink({
  href,
  className,
  children,
}: NavigationLinkProps) {
  const pathname = usePathname()
  const { isLogin } = useAuth()
  const { setShowExitModal, setTargetPath } = useExitPreventionStore()

  const isApply = pathname === '/apply'

  const handleNavigation = (path: string) => {
    // 로그인한 상태라면 이탈 방지 모달 표시
    if (isApply && isLogin) {
      setTargetPath(path)
      setShowExitModal(true)
      return false
    }
    return true
  }

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    if (pathname === href) return
    if (!handleNavigation(href)) {
      e.preventDefault()
    }
  }

  return (
    <Link href={href} className={className} onClick={handleClick}>
      {children}
    </Link>
  )
}
