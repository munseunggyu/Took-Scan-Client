import { useQuery } from '@tanstack/react-query'
import { getUserDetail } from '.'
import { getUserSummaries } from './apis'
import { authKeys } from './keys'

// 유저 정보 조회
export const useUserSummaries = () => {
  return useQuery({
    queryKey: authKeys.summaries(),
    queryFn: getUserSummaries,
    select: (data) => data.data ?? null,
  })
}

// 유저 상세 정보 조회
export const useUserDetail = () => {
  return useQuery({
    queryKey: authKeys.detail(),
    queryFn: getUserDetail,
    select: (data) => data.data ?? null,
    staleTime: 20 * 1000,
  })
}
