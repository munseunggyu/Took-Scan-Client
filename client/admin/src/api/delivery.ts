import type { TrackingListRes } from '@/types'
import { httpInstance } from '@tookscan/config'
import type { OrderStatus } from '@tookscan/types'

interface Mappedtracking {
  orderId: number
  orderNumber: string
  name: string
  phone: string
  status: OrderStatus
  totalCharge: number
  address: string
}

export const getTrackingOverview = async (
  searchType?: string,
  search?: string,
  startDate?: string,
  endDate?: string,
  page: number = 1,
  size: number = 10
): Promise<Mappedtracking[]> => {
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
      })
    )
    return mappedtracking
  }
  return []
}

export const deleteOrder = async (orderIds: number[]): Promise<void> => {
  await httpInstance.delete(`admins/orders`, {
    json: {
      orderIds,
    },
  })
}
