import type { Common, Provider } from '@tookscan/types'

export type SendAuthCodeRes = Common<{
  try_cnt: number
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

export type CheckPhoneNumberExistRes = Common<{ is_valid: boolean }>
