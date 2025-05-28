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

export type SendAuthCodeRes = Common<{
  tryCnt: number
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

export type FindSerialIdRes = Common<{
  provider: Provider
  serial_id: string
  name: string
}>

export type FindPasswordRes = Common<{
  temporary_password: string
}>

export type ReissueTokenRes = Common<{
  access_token: string
  refresh_token: string
}>
