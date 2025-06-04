import { useQueryClient } from '@tanstack/react-query'
import { rootAuthKeys, useUserInfo } from '../api/auth'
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

  const { data, isLoading, error } = useUserInfo()

  const isLogin = Boolean(
    data?.data && !error && data?.data?.account_type !== 'GUEST'
  )

  const refetchAuth = () => {
    queryClient.invalidateQueries({
      queryKey: rootAuthKeys.all,
    })
  }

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
