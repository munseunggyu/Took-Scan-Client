import type {
  ApplyCouponRes,
  DeliveryRes,
  GetOrderDetailRes,
  GetOrderListRes,
  OrderRequest,
  OrderResponse,
  StartScanRes,
} from '@/types'
import { httpInstance } from '@tookscan/config'

// 회원 주문 API 호출 함수
export const postOrder = async (
  orderData: OrderRequest
): Promise<OrderResponse> => {
  try {
    const response = await httpInstance.post('users/orders', {
      json: orderData,
    })

    return response.json()
  } catch (error) {
    throw error
  }
}

export const getOrderList = async ({
  page,
  size,
  sort,
  direction,
}: {
  page: number
  size: number
  sort: 'createdAt'
  direction: 'desc' | 'asc'
}): Promise<GetOrderListRes> => {
  const response = await httpInstance.get('users/orders/overviews', {
    searchParams: {
      page,
      size,
      sort,
      direction,
    },
  })
  return response.json()
}

export const getOrderDetail = async (
  orderNumber: string
): Promise<GetOrderDetailRes> => {
  const response = await httpInstance.get(`users/orders/${orderNumber}/details`)
  return response.json()
}

export const getGuestOrder = async (
  name: string,
  orderNumber: string
): Promise<GetOrderDetailRes> => {
  const response = await httpInstance.get('guests/orders/details', {
    searchParams: {
      name,
      'order-number': orderNumber,
    },
  })
  return response.json()
}

export const startScan = async (order: string): Promise<StartScanRes> => {
  const response = await httpInstance.patch(`users/orders/${order}/scan`)
  return response.json()
}

export const getDeliveryTracking = async (
  orderId: string
): Promise<DeliveryRes> => {
  const response = await httpInstance.get(`users/orders/${orderId}/delivery`)
  return response.json()
}

export const applyCoupon = async (coupon: string): Promise<ApplyCouponRes> => {
  const response = await httpInstance.get('users/orders/coupon/detail', {
    searchParams: {
      'coupon-code': coupon,
    },
  })
  return response.json()
}
