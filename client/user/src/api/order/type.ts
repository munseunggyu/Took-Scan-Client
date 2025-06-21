import type { Address } from '@/api/auth'
import type { Common, PageInfo } from '@tookscan/types'
import type {
  Coupon,
  Order,
  OrderDetail,
  OrderStatus,
  RecoveryOption,
} from '../../types'

export interface OrderRequest {
  documents: {
    name: string
    page_count: number
    recovery_option: 'DISCARD' | 'RAW' | 'SPRING'
  }[]
  delivery_info: {
    receiver_name: string
    phone_number: string
    email: string
    request: string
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
  }
  coupon_id?: number | null
  is_one_day_scan?: boolean
}

export type OrderResponse = Common<{
  order_number: string
  order_id: string
}>

export type GetOrderListParams = {
  size: number
  sort: string
  orderStatus: OrderStatus | 'all'
  searchDuration: string
  startDate?: string
  endDate?: string
}

export interface GetOrderStatusCount {
  scan_completed: number
  scan_in_progress: number
  scan_waiting: number
}

export type GetOrderListRes = Common<{
  orders: Order[]
  page_info: PageInfo
  status_count: GetOrderStatusCount
}>

export type GetOrderDetailRes = Common<OrderDetail>

export type StartScanRes = Common<null>

export type DeliveryRes = Common<{
  tracking_number: string
  carrier_name: string
  delivery_status:
    | 'SCAN_COMPLETED'
    | 'POST_WAITING'
    | 'POST_PREPARING'
    | 'POST_INPROGRESS'
    | 'POST_COMPLETED'
    | 'UNKNOWN'
  events: {
    time: string
    status: {
      code:
        | 'UNKNOWN'
        | 'INFORMATION_RECEIVED'
        | 'AT_PICKUP'
        | 'IN_TRANSIT'
        | 'OUT_FOR_DELIVERY'
        | 'ATTEMPT_FAIL'
        | 'DELIVERED'
        | 'AVAILABLE_FOR_PICKUP'
        | 'EXCEPTION'
      name: string
    }
    description: string
  }[]
}>

export type ApplyCouponRes = Common<Coupon>

export interface EstimateOrderPriceRequest {
  documents: {
    name: string
    page_count: number
    recovery_option: RecoveryOption
    is_ocr_enabled: boolean
    is_checked: boolean
  }[]
  is_one_day_scan: boolean
  coupon_id?: number
}

export type EstimateOrderPrice = Pick<
  OrderDetail,
  | 'documents'
  | 'documents_price'
  | 'one_day_scan_price'
  | 'delivery_price'
  | 'cutting_price'
  | 'coupon_type'
  | 'coupon_price'
  | 'coupon_percentage'
  | 'payment_total'
> & { recovery_price: number }

export type EstimateOrderPriceResponse = Common<EstimateOrderPrice>

export interface UpdateOrderInfoRequest {
  email: string
  address: Address
  delivery_request?: string
}

export interface UpdateOrderHistoryRequest {
  documents: {
    name: string
    page_count: number
    recovery_option: RecoveryOption
  }[]

  is_one_day_scan: boolean
  address?: Address
  delivery_request?: string
}
