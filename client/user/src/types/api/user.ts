import type { Address } from '@/api/auth'
import type { Common } from '@tookscan/types'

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
  birth?: string
}>

export interface UserDetailFetchRequest {
  phone_number: string
  email?: string
  address?: Address
  is_receive_email: boolean
  is_receive_sms: boolean
  delivery_request?: string
  gender?: 'MALE' | 'FEMALE'
  birth?: string
}

export type UserDetailFetchRes = Common<null>

export type testEmailRes = Common<null>

export type testedEmailRes = {
  success: true
  data: {
    is_sent: boolean
  }
  error: null
}

export type testPWRes = {
  success: true
  data: {
    is_valid: boolean
  }
  error: null
}
