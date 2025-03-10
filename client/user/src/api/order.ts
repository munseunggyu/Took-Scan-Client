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

// 회원/비회원 주문 API 호출 함수
export const postOrder = async (
  orderData: OrderRequest,
  isLogin: boolean
): Promise<OrderResponse> => {
  try {
    const response = await httpInstance.post(
      `${isLogin ? 'users' : 'guests'}/orders`,
      {
        json: orderData,
      }
    )

    return response.json()
  } catch (error) {
    throw error
  }
}

export const getOrderList = async (
  page: number,
  size: number,
  search: string | null = '',
  sort: 'createdAt' = 'createdAt',
  direction: 'desc' | 'asc' = 'desc'
): Promise<GetOrderListRes> => {
  const response = await httpInstance.get('users/orders/overviews', {
    searchParams: {
      page,
      size,
      search: search ?? '',
      sort,
      direction,
    },
  })
  return response.json()
}

export const getOrderDetail = async (
  orderNumber: number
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

export const startScan = async (order: number): Promise<StartScanRes> => {
  const response = await httpInstance.patch(`users/orders/${order}/scan`)
  return response.json()
}

export const getDeliveryTracking = async (
  orderId: number,
  isLogin: boolean
): Promise<DeliveryRes> => {
  const response = await httpInstance.get(
    `${isLogin ? 'users' : 'guests'}/orders/${orderId}/delivery`
  )
  return response.json()
}

export const applyCoupon = async (
  coupon: string,
  isLogin: boolean
): Promise<ApplyCouponRes> => {
  const response = await httpInstance.get(
    `${isLogin ? 'users' : 'guests'}/orders/coupon/detail`,
    {
      searchParams: {
        'coupon-number': coupon,
      },
    }
  )
  return response.json()
}
