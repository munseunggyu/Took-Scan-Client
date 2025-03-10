import type { Common, PageInfo } from '@tookscan/types'

export type OrderStatus =
  | 'APPLY_COMPLETED'
  | 'PAYMENT_WAITING'
  | 'PAYMENT_COMPLETED'
  | 'SCAN_IN_PROGRESS'
  | 'ALL_COMPLETED'
  | 'CANCEL'
  | 'AS'

export interface Document {
  name: string
  page: number
  price: number
  recovery_option: 'DISCARD' | 'RAW' | 'SPRING'
}

export interface RestoreOrder {
  name: string
  order_id: number
  order_number: string
  status: OrderStatus
  phone_number: string
  documents: {
    documents: Document[]
    total_count: number
  }
}

export type RestoreSummaryRes = Common<{
  orders: RestoreOrder[]
  page_info: PageInfo
}>
