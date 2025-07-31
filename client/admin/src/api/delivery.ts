// api/delivery.ts
import type { TrackingListRes } from '@/types'
import { httpInstance } from '@tookscan/config'
import type { OrderStatus } from '@tookscan/types'

interface Mappedtracking {
  orderId: string
  orderNumber: string
  name: string
  phone: string
  status: OrderStatus
  totalCharge: number
  address: string
  delivery_id: number
}

export interface PageInfo {
  current_page: number
  page_size: number
  total_page: number
  total_item: number
}

// 배송 리스트 내보내기
export const exportDeliveries = async (orderIds: string[]): Promise<Blob> => {
  const response = await httpInstance.post('admins/deliveries/export', {
    json: { order_ids: orderIds },
  })
  return response.blob()
}

// 운송장 번호 일괄 등록
export const uploadTrackingNumbers = async (
  file: File
): Promise<{
  success: boolean
  data: Record<string, unknown>
  error?: {
    code: number
    message: string
  }
}> => {
  const formData = new FormData()
  formData.append('file', file)

  const response = await httpInstance.post(
    'admins/deliveries/tracking-number',
    {
      body: formData,
    }
  )

  const result = await response.json()
  return result as {
    success: boolean
    data: Record<string, unknown>
    error?: {
      code: number
      message: string
    }
  }
}

export const getTrackingOverview = async (
  searchType?: string,
  search?: string,
  startDate?: string,
  endDate?: string,
  page: number = 1,
  size: number = 10
): Promise<{ orders: Mappedtracking[]; pageInfo: PageInfo }> => {
  const response = await httpInstance.get(`admins/deliveries/overviews`, {
    searchParams: {
      'search-type': searchType || '',
      search: search || '',
      ...(startDate && { 'start-data': startDate }),
      ...(endDate && { 'end-date': endDate }),
      page: page,
      size: size,
    },
  })
  const result: TrackingListRes = await response.json()

  if (result && result.data && result.data.orders) {
    const mappedtracking: Mappedtracking[] = result.data.orders.map(
      (order) => ({
        orderId: order.order_id,
        orderNumber: order.order_number,
        name: order.name,
        phone: order.phone_number,
        status: order.status,
        totalCharge: order.payment_amount,
        address: `${order.address.address_name} ${order.address.address_detail}`,
        delivery_id: order.delivery_id,
      })
    )
    const { current_page, page_size, total_page, total_item } =
      result.data.page_info
    const pageInfo: PageInfo = {
      current_page,
      page_size,
      total_page,
      total_item,
    }
    return { orders: mappedtracking, pageInfo }
  }
  return {
    orders: [],
    pageInfo: {
      current_page: 1,
      page_size: size,
      total_page: 1,
      total_item: 0,
    },
  }
}

export const patchTracking = async (
  deliveryId: number,
  payload: { tracking_number: number }
): Promise<void> => {
  const response = await httpInstance.patch(
    `admins/deliveries/${deliveryId}/tracking-number`,
    {
      json: payload,
    }
  )
  return response.json()
}

export const patchDeliveryInfo = async (
  deliveryId: string,
  payload: {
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
    }
    request?: string
    tracking_number?: string
    email: string
  }
): Promise<void> => {
  const response = await httpInstance.put(`admins/deliveries/${deliveryId}`, {
    json: payload,
  })
  return response.json()
}
