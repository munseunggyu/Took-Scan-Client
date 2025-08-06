'use client'

import { useQuery } from '@tanstack/react-query'
import { logout, rootAuthKeys, userInfo } from '@tookscan/api'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

export const ProtectAdmin = () => {
  const pathname = usePathname()
  const { data } = useQuery({
    queryKey: [...rootAuthKeys.all, pathname],
    queryFn: userInfo,
    staleTime: 20 * 1000,
  })

  useEffect(() => {
    if (data?.data?.account_type === 'USER') {
      alert('관리자 권한이 없습니다.')
      logout()
      window.location.href = '/auth/login'
    }
  }, [data?.data?.account_type, pathname])

  return null
}
