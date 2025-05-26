import type { Common } from '@tookscan/types'

export type UserSummariesResponse = Common<{
  name: string
  phone_number: string
  email?: string
  address?: {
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
}>

export type UserDetailRes = Common<{
  name: string
  provider: 'DEFAULT' | 'KAKAO' | 'GOOGLE' | 'NAVER'
  serial_id?: string
  phone_number: string
  email?: string
  address?: {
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
  is_receive_email: boolean
  is_receive_sms: boolean
  delivery_request?: string
}>

export interface UserDetailFetchRequest {
  phone_number: string
  email?: string
  address?: {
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
  is_receive_email: boolean
  is_receive_sms: boolean
  delivery_request?: string
}

export type UserDetailFetchRes = Common<null>

export type PWFetchRes = Common<null>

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
