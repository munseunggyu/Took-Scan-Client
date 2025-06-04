import { useQuery } from '@tanstack/react-query'
import { authKeys, userInfo, UserInfoRes } from '.'

export const useUserInfo = () => {
  return useQuery<UserInfoRes>({
    queryKey: authKeys.all,
    queryFn: userInfo,
    staleTime: 20 * 1000,
    gcTime: 20 * 1000,
  })
}
