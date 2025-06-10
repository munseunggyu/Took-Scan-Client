import { useQuery } from '@tanstack/react-query'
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
