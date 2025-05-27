import type { AccountType, Common } from '@tookscan/types'

export type LoginRes = Common<{
  access_token: string
  refresh_token: string
  account_type: AccountType
}>
