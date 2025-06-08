import { useQuery } from '@tanstack/react-query'
import type { UserInfoRes } from '.';
import { rootAuthKeys, userInfo } from '.'

export const useUserInfo = () => {
  return useQuery<UserInfoRes>({
    queryKey: rootAuthKeys.all,
    queryFn: userInfo,
    staleTime: 20 * 1000,
  })
}
