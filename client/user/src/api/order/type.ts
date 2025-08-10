import type { Address } from '@/api/auth'
import type { Common, PageInfo } from '@tookscan/types'
import type {
  Coupon,
  Order,
  OrderDetail,
  OrderStatus,
  RecoveryOption,
} from '../../types'

export interface OrderDocument {
  name: string
  page_count: number
  recovery_option: RecoveryOption
  is_ocr_enabled: boolean
}
export interface OrderRequest {
  documents: OrderDocument[]
  delivery_info: {
    receiver_name: string
    phone_number: string
    email: string
    request: string
    address?: Address
  }
  coupon_id?: string | null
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
  customer_key: string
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
  coupon_id?: string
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
  address?: Address
  delivery_request?: string
}

export interface UpdateOrderHistoryRequest {
  documents: {
    id: string
    name: string
    page_count: number
    recovery_option: RecoveryOption
    is_ocr_enabled: boolean
  }[]

  is_one_day_scan: boolean
  address?: Address
  delivery_request?: string
}
