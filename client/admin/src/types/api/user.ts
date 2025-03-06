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
  }
}>

export type UserDetailRes = Common<{
  serial_id: string
  name: string
  provider: 'DEFAULT' | 'KAKAO' | 'GOOGLE'
  phone_number: string
  email: string
  address: {
    address_name: string
    region_1depth_name: string
    region_2depth_name: string
    region_3depth_name: string
    region_4depth_name?: string
    address_detail: string
    longitude: number
    latitude: number
  }
  memo: string
}>
export type UserListRes = Common<{
  users: {
    id: number
    serial_id: string
    name: string
    phone_number: string
    email: string
    sign_in_date: string 
    total_order_amount: number
    total_order_count: number
    memo?: string
    group_infos: {
      total_count: number
      groups: {
        id: number
        name: string
      }[]
    }
  }[]
  page_info: {
    current_page: number
    page_size: number
    total_pages: number
    total_items: number
  }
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
  }
  is_receive_email: boolean
  is_receive_sms: boolean
}

export type UserDetailFetchRes = Common<null>

export type PWFetchRes = Common<null>

export type testEmailRes = Common<null>
