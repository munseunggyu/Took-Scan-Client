import type { AccountType, Common, Provider } from '@tookscan/types'

export type LoginRes = Common<{
  access_token: string
  refresh_token: string
  account_type: AccountType
}>

export type SendAuthCodeRes = Common<{
  tryCnt: number
}>

export type FindSerialIdRes = Common<{
  provider: Provider
  serial_id: string
  name: string
}>

export type VerifyAuthCodeRes = {
  success: boolean
  data: {
    tryCnt: number
  }
  error: {
    code?: number
    message?: string
  } | null
}

export type FindPasswordRes = Common<{
  temporary_password: string
}>

export type PWFetchRes = Common<null>
