import type { Direction } from '@/types'

// types
export interface Customer {
  id: string
  serial_id: string
  name: string
  phone_number: string
  email: string
  total_order_count: number
  total_payment_amount: number
  total_order_document_count: number
  sign_up_date: string
  memo: string
  provider: string
}

export interface CustomerParams {
  searchType: string
  searchQuery: string
  startDate: string | null
  endDate: string | null
  page: number
  size: number
  status?: string // all, enrolled withdrew
  provider?: string // DEFAULT, KAKAO, GOOGLE, NAVER
  sort?: string // order-count, total-pages, total-amount
  direction?: Direction
}

export interface DetailCustomer {
  serialId: string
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
    zone_code: string
  }
  memo: string
}
