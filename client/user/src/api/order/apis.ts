import type { EstimateOrderPriceResponse } from '@tookscan/api/order'
import { httpInstance } from '@tookscan/config'
import type { Common } from '@tookscan/types'
import type {
  ApplyCouponRes,
  DeliveryRes,
  EstimateOrderPriceRequest,
  GetOrderDetailRes,
  GetOrderListParams,
  GetOrderListRes,
  OrderRequest,
  OrderResponse,
  StartScanRes,
  UpdateOrderHistoryRequest,
  UpdateOrderInfoRequest,
} from './type'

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

export const estimateOrderPrice = async (
  body: EstimateOrderPriceRequest
): Promise<EstimateOrderPriceResponse> => {
  const response = await httpInstance.post('orders/estimate', {
    json: {
      ...body,
    },
  })
  return response.json()
}

export const updateOrderInfo = async (
  orderId: string,
  body: UpdateOrderInfoRequest
) => {
  const response = await httpInstance.patch(`users/orders/${orderId}/info`, {
    json: body,
  })
  return response.json()
}

export const updateOrderHistory = async (
  orderId: string,
  body: UpdateOrderHistoryRequest
) => {
  const response = await httpInstance.patch(`users/orders/${orderId}/history`, {
    json: body,
  })
  return response.json()
}

export const getOrderList = async ({
  page,
  size,
  sort,
  startDate,
  endDate,
  orderStatus,
}: GetOrderListParams & {
  page?: number
}): Promise<GetOrderListRes> => {
  const searchParams: Record<string, string | number | boolean> = {
    page: page!,
    size,
    sort,
    direction: 'desc',
    ...(startDate && { startDate }),
    ...(endDate && { endDate }),
    ...(orderStatus &&
      orderStatus !== 'all' && {
        'order-status': orderStatus,
      }),
  }
  const response = await httpInstance.get('users/orders/overviews', {
    searchParams,
  })
  return response.json()
}

export const getOrderDetail = async (
  orderNumber: string
): Promise<GetOrderDetailRes> => {
  const response = await httpInstance.get(`users/orders/${orderNumber}/details`)
  return response.json()
}

export const startScan = async (
  orderId: string | number
): Promise<StartScanRes> => {
  const response = await httpInstance.patch(`users/orders/${orderId}/scan`)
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
  if (!response.ok) {
    const error = await response.json()
    throw error
  }
  return response.json()
}

// 주문 취소
export const cancelOrder = async (orderId: string) => {
  const response = await httpInstance.patch(`users/orders/${orderId}/cancel`)
  if (!response.ok) {
    const error = await response.json()
    throw error
  }
  return response.json()
}

export const getGuestOrderDetails = async (
  orderNumber: string
): Promise<
  Common<{
    id: string
    order_number: string
    amount: number
    order_name: string
    phone_number: string
    user_name: string
    email: string
    customer_key: string
  }>
> => {
  const response = await httpInstance.get(
    `guests/orders/${orderNumber}/details`
  )
  if (!response.ok) {
    const error = await response.json()
    throw error
  }
  return response.json()
}
