import type { Common } from '@tookscan/types'

export type AccountType = 'USER' | 'ADMIN' | 'GUEST'
export type Provider = 'DEFAULT' | 'KAKAO' | 'GOOGLE' | null

export type LoginRes = Common<{
  access_token: string
  refresh_token: string
  account_type: AccountType
}>

export type UserInfoRes = Common<{
  account_type: AccountType
  name: string
  provider: Provider
}>

export type ReissueTokenRes = Common<{
  access_token: string
  refresh_token: string
}>
