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

export type Address = {
  address_name: string
  region_1depth_name: string
  region_2depth_name: string
  region_3depth_name: string
  region_4depth_name?: string
  address_detail: string
  longitude: number
  latitude: number
  zone_code: string
}

export type UserSummariesResponse = Common<{
  name: string
  phone_number: string
  email?: string
  address?: Address
  delivery_request?: string
}>

export type userDeleteResponse = Common<{
  success: boolean
  data: null
  error: null
}>

export type UserDetailRes = Common<{
  name: string
  provider: 'DEFAULT' | 'KAKAO' | 'GOOGLE' | 'NAVER'
  serial_id?: string
  phone_number: string
  email?: string
  address?: Address
  is_receive_email: boolean
  is_receive_sms: boolean
  delivery_request?: string
  gender?: 'MALE' | 'FEMALE'
  birth?: string // yyyy-MM-dd 형태
}>

export interface UserDetailPutReq {
  phone_number: string
  email?: string
  address?: Address
  is_receive_email: boolean
  is_receive_sms: boolean
  delivery_request?: string
  gender?: 'MALE' | 'FEMALE'
  birth?: string // yyyy-MM-dd 형태
}

export type UserDetailPutRes = Common<null>
