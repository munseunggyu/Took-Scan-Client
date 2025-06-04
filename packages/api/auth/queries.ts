import { useQuery } from '@tanstack/react-query'
import { rootAuthKeys, userInfo, UserInfoRes } from '.'

export const useUserInfo = () => {
  return useQuery<UserInfoRes>({
    queryKey: rootAuthKeys.all,
    queryFn: userInfo,
    staleTime: 20 * 1000,
    gcTime: 20 * 1000,
  })
}
