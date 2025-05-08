// useMakeOrderRequest.ts
'use client'

import type { ShippingInfo } from '@/app/(nonRoot)/apply/_types/apply'
import type { OrderRequest } from '@/types/api/order'
import type { Books } from '@tookscan/types'

export function useMakeOrderRequest(
  books: Books[],
  shippingInfo: ShippingInfo
) {
  // 만약 더 복잡한 로직이 생긴다면 여기에 작성
  const orderRequest: OrderRequest = {
    documents: books.map((book) => ({
      name: book.name,
      request: '',
      page_prediction: book.pages ?? 0,
      recovery_option: book.restoreOption?.toUpperCase() as
        | 'DISCARD'
        | 'RAW'
        | 'SPRING',
    })),
    delivery_info: {
      receiver_name: shippingInfo.recipient,
      phone_number: shippingInfo.phone.replace(/-/g, ''),
      email: shippingInfo.email,
      request: shippingInfo.request,
      address: {
        address_name: shippingInfo.address,
        region_1depth_name: shippingInfo.region_1depth_name,
        region_2depth_name: shippingInfo.region_2depth_name,
        region_3depth_name: shippingInfo.region_3depth_name,
        region_4depth_name: shippingInfo.region_4depth_name,
        address_detail: shippingInfo.addressDetail,
        longitude: shippingInfo.longitude,
        latitude: shippingInfo.latitude,
      },
    },
  }
  return orderRequest
}
