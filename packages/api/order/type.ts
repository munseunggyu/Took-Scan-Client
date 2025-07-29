export type RecoveryOption = 'RAW' | 'SPRING' | 'DISCARD'

export interface EstimateOrderPriceRequest {
  documents: {
    name: string
    page_count: number
    recovery_option: RecoveryOption
    is_ocr_enabled: boolean
    is_checked: boolean
    recovery_option_price?: number
  }[]
  is_one_day_scan: boolean
  coupon_id?: number
  delivery_price?: number
}

export interface EstimateOrderDocumentPrice {
  name: string
  page_count: number
  document_price: number
  recovery_option: RecoveryOption
  recovery_price: number
  one_day_scan_price: number
  ocr_price: number
  cutting_price: number
  page_price: number
}

export interface EstimateOrderTotalPrice {
  documents_price: number
  one_day_scan_price: number
  ocr_price?: number
  delivery_price: number
  recovery_price: number
  cutting_price: number
  coupon_type: string
  coupon_price: number
  coupon_percentage: number
  payment_total: number
  page_price: number
  document_price: number
}
export interface EstimateOrderPriceData extends EstimateOrderTotalPrice {
  documents: EstimateOrderDocumentPrice[]
}

export interface EstimateOrderPriceResponse {
  data: EstimateOrderPriceData
}
