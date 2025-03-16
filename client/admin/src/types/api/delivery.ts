import type { Common, OrderStatus } from '@tookscan/types'

export type TrackingListRes = Common<{
  orders: {
    order_id: string
    order_number: string
    name: string
    phone_number: string
    status: OrderStatus
    payment_amount: number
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
    delivery_id: number
  }[]
  page_info: {
    current_page: number
    page_size: number
    total_page: number
    total_item: number
  }
}>
