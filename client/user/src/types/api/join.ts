import type { Common } from '@tookscan/types'

export interface SignUpDefaultRequest {
  name: string
  serial_id: string
  password: string
  phone_number: string
  is_receive_email: boolean
  is_receive_sms: boolean
  gender: 'MALE' | 'FEMALE'
  birth: string
}

export interface SignUpOAuthRequest {
  name: string
  phone_number: string
  is_receive_email: boolean
  is_receive_sms: boolean
}

export type SignUpRes = Common<null>

export type SignUpIDCheckRes = Common<{ is_valid: boolean }>
