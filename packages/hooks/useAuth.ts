'use client'

import { useQueryClient } from '@tanstack/react-query'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { logout, rootAuthKeys, useUserInfo } from '../api/auth'
import type { AccountType } from '../types'

export interface AuthState {
  isLogin: boolean
  username: string
  accountType: AccountType
  isLoading: boolean
  error: unknown
  provider: 'KAKAO' | 'GOOGLE' | 'DEFAULT'
}

export const useAuth = () => {
  const queryClient = useQueryClient()
  const pathname = usePathname()

  const { data, isLoading, error } = useUserInfo()

  const isLogin = Boolean(
    data?.data && !error && data?.data?.account_type !== 'GUEST'
  )

  const refetchAuth = () => {
    queryClient.invalidateQueries({
      queryKey: rootAuthKeys.all,
    })
  }

  useEffect(() => {
    if (data?.data?.account_type === 'ADMIN') {
      alert('권한이 맞지 않습니다.')
      logout()
      window.location.href = '/auth/login'
    }
  }, [data?.data?.account_type, pathname])
  return {
    isLogin,
    username: data?.data?.name || 'USER',
    accountType: data?.data?.account_type || 'GUEST',
    refetchAuth,
    isLoading,
    error,
    provider: data?.data?.provider || 'DEFAULT',
  }
}
