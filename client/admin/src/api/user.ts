import { httpInstance } from '@tookscan/config'
import type { UserDetailRes } from '@/types'

export const getUserDetail = async (): Promise<
  UserDetailRes['data'] | null
> => {
  const response = await httpInstance.get('users/{id}/details')
  const result: UserDetailRes = await response.json()
  return result?.data ?? null
}
