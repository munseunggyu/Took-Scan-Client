/* eslint-disable max-lines */
// types

import type { Direction, SearchType } from '@/types'
import type { Document } from '@/types/api'
import type {
  Common,
  EasyPaymentProvider,
  OrderStatus,
  PageInfo,
  PaymentMethod,
} from '@tookscan/types'
import type { Address } from '../account'

export type OrderDetailDocumentsRes = Common<{
  order_status: OrderStatus
  order_number: string
  order_memo: string
  initial_documents: {
    id: number
    name: string
    page_count: number
    recovery_option: string
    price: number
  }[]
  real_documents: RealDocument[]
  payment_info: {
    documents_price: number
    delivery_price: number
    total_price: number
  }
}>

export type UploadStatus =
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'FAILED'
  | 'PENDING'
  | 'WATERMARKING'
  | 'UPLOADING' // 클라이언트 측 상태 값
export interface Pdf {
  name: string
  expired_at: string | null
  is_expired: boolean
  pdf_url: string
  id: string
  upload_status: UploadStatus
}

export type OrderDeliveryRes = Common<{
  user_info: {
    id: number
    name: string
    phone_number: string
    email: string
  } | null
  delivery_info: {
    id: number
    receiver_name: string
    phone_number: string
    address: {
      address_name: string
      region_1depth_name: string
      region_2depth_name: string
      region_3depth_name: string
      region_4depth_name?: string
      address_detail: string
      longitude: number
      latitude: number
      zone_code: number
    }
    request?: string
    tracking_number?: string
    email: string
  }
}>

export type OrderBriefsRes = Common<{
  all_completed_count: number
  apply_completed_count: number
  cancel_count: number
  company_arrived_count: number
  payment_completed_count: number
  payment_waiting_count: number
  post_waiting_count: number
  recovery_in_progress_count: number
  scan_completed_count: number
  scan_in_progress_count: number
  total_count: number
  as_count: number
}>

export type OrderScanBriefsRes = Common<{
  files_count: number
  status: string
  email: string
}>

export type StaticSummaryRes = Common<{
  today_visitant_count: number
  today_page_view_count: number
  statistics: {
    year_month: string
    page_view_count: number
    visitant_count: number
    sign_up_count: number
    order_count: number
    sales: number
  }[]
}>

export interface MappedOrderSummaries {
  orderId: string
  orderNumber: string
  name: string
  phone: string
  quantity: number
  status: string
  price: number
  orderDate: string
  documents?: {
    // 추후 required로 변경할 것
    total_count: number
    documents: Document[]
  }
}

export type OrderSummariesRes = Common<{
  orders: [
    {
      id: string
      order_number: string
      name: string
      phone_number: string
      status: string
      predicted_price: number
      apply_date: string
      documents: {
        total_count: number
        documents: Document[]
      }
    },
  ]
  page_info: PageInfo
}>

export type OrderStatusRes = Common<{
  success: boolean
  data: string
  error: string
}>

export interface OrderSearchType extends SearchType {
  direction?: Direction
  sort?: string
  orderStatus?: OrderStatus
  customerId?: string
  name?: string
  isAsInProgress?: boolean
  // New query parameters supported by admins/orders/overviews
  isInProgress?: boolean
  isOneDayScan?: boolean
  hasRecoveryOption?: boolean
  customerKey?: string
}
export interface OrderOverView {
  order_id: string
  order_number: string
  name: string
  order_status: OrderStatus
  predicted_price: number
  payment_amount: number | null
  payment_method: PaymentMethod
  easy_payment_provider?: EasyPaymentProvider
  order_date: string
  payment_date: string | null
  pdf_send_date?: string
  is_one_day_scan: boolean
  has_recovery_option: boolean
  tracking_number?: string
  is_as_in_progress: boolean
  memo?: string
  documents: {
    total_count: number
    documents: Document[]
  }
}
export type OrderOverViewRes = Common<{
  orders_info: {
    total_count: number
    apply_completed_count: number
    company_arrived_count: number
    payment_waiting_count: number
    payment_completed_count: number
    scan_in_progress_count: number
    scan_completed_count: number
    recovery_in_progress_count: number
    post_waiting_count: number
    all_completed_count: number
    cancel_count: number
    overall_total_count: number
    overall_in_progress_count: number
    overall_completed_count: number
  }
  orders: OrderOverView[]
  page_info: PageInfo
}>

export type OrderSort = 'payment-amount' | 'order-date' | 'payment-date'

export interface RealDocument {
  id: number
  name: string
  page_count: number
  page_price: number
  recovery_option: string
  recovery_option_price: number
  is_ocr_enabled: boolean
  ocr_price: number
  total_price: number
  pdfs: Pdf[]
}
export interface PaymentInfo {
  documents_price: number
  default_price: number
  is_one_day_scan: boolean
  one_day_scan_price: number
  cutting_price: number
  delivery_price: number
  coupon_discount: number
  total_price: number
  coupon_name: string | null
  coupon_id?: string
}

export interface InitialOrder {
  created_at: string
  initial_documents: RealDocument[]
  initial_payment_info: PaymentInfo
  order_number: string
  is_one_day_scan: boolean
}

export interface OrderDetail {
  order_status: OrderStatus
  order_number: string
  is_as_in_progress: boolean
  order_memo: string
  created_at: string
  arrived_at: string
  paymented_at: string | null
  pdf_sended_at: string | null
  receipt_url: string | null
  payment_provider: EasyPaymentProvider
  payment_method: PaymentMethod
  cancel_reason: string | null
  cancelled_at: string | null
  recovery_completed_at: string | null
  tracking_number: string | null
  tracking_number_registered_at: string | null
  user: {
    id: string
    name: string
    phone_number: string
    email?: string
    address: Address
    delivery_id: string
    delivery_request: string | null
  }
  documents: RealDocument[]

  payment_info: PaymentInfo
  initial_order: InitialOrder
}

export type OrderDetailRes = Common<OrderDetail>

export interface PaymentData {
  documents_price: number
  delivery_price: number
  refund_price?: number
  payment_method:
    | 'CARD'
    | 'VERTUAL_ACCOUNT'
    | 'EASY_PAY'
    | 'PHONE'
    | 'ACCOUNT_TRANSFER'
    | 'GIFT_VOUCHER'
  payment_easy_pay?: EasyPaymentProvider
  total_price: number
}

export type PaymentRes = Common<PaymentData>

export interface PdfResponse {
  success: boolean
  data: {
    pdf_url: string
  }
  error?: unknown
}

export interface OrderPatchUserInfoPayload {
  receiver_name: string
  phone_number: string
  address: Address
  request?: string
  tracking_number?: string
  email: string
}

export interface PostPaymentInfoPayload {
  order_id: string
  total_amount: number
  approved_at: string
  method: string
}
export interface PostUploadRes {
  file_name: string
  headers: {
    [key: string]: string
  }
  pdf_id: string
  url: string
}

export interface GetPdfUploadStatusRes {
  upload_status: UploadStatus
  pdf_url_for_admin: string
  name: string
}
