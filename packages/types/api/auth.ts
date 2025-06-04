import type { AccountType } from '../'
import type { Common } from '../api'
import type { Provider } from '../common'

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
