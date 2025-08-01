// useMakeOrderRequest.ts
'use client'

import type { OrderRequest } from '@/api'
import type { ShippingInfo } from '@/types/book'
import type { Books } from '@tookscan/types'

export function makeOrderRequest({
  books,
  shippingInfo,
  onedayScan,
  couponId,
}: {
  books: Books[]
  shippingInfo: ShippingInfo
  onedayScan: boolean
  couponId?: number
}) {
  // 만약 더 복잡한 로직이 생긴다면 여기에 작성
  const orderRequest: OrderRequest = {
    documents: books.map((book) => ({
      name: book.name,
      page_count: book.pages ?? 0,
      recovery_option: book.restoreOption?.toUpperCase() as
        | 'DISCARD'
        | 'RAW'
        | 'SPRING',
      is_ocr_enabled: book.is_ocr_enabled,
    })),
    delivery_info: {
      receiver_name: shippingInfo.recipient,
      phone_number: shippingInfo.phone.replace(/\D/g, ''),
      email: shippingInfo.email || '',
      request: shippingInfo.request || '',
      address: {
        address_name: shippingInfo.address?.address_name || '',
        address_detail: shippingInfo.address?.address_detail || '',
        region_1depth_name: shippingInfo.address?.region_1depth_name || '',
        region_2depth_name: shippingInfo.address?.region_2depth_name || '',
        region_3depth_name: shippingInfo.address?.region_3depth_name || '',
        region_4depth_name: shippingInfo.address?.region_4depth_name || '',
        longitude: shippingInfo.address?.longitude ?? 0,
        latitude: shippingInfo.address?.latitude ?? 0,
        zone_code: shippingInfo.address?.zone_code || '',
      },
    },
    coupon_id: couponId as unknown as string,
    is_one_day_scan: onedayScan,
  }
  return orderRequest
}
