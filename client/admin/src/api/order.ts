import type {
  OrderBriefsRes,
  StaticSummaryRes,
  OrderSummeriesRes,
} from '@/types/api'
import { httpInstance } from '@tookscan/config'

interface MappedOrderSummeries {
  orderId: number
  orderNumber: string
  name: string
  phone: string
  quantity: number
  status: string
  price: number
  orderDate: string
}

export const orderBriefs = async (): Promise<OrderBriefsRes> => {
  const response = await httpInstance.get('admins/orders/briefs')
  return response.json()
}

export const staticSummary = async (
  sDate: string,
  eDate: string
): Promise<StaticSummaryRes> => {
  const response = await httpInstance.get('admins/statistics/summaries', {
    searchParams: {
      'start-year-month': sDate,
      'end-year-month': eDate,
    },
  })
  return response.json()
}

export const getOrderSummaries = async (
  searchType?: string,
  search?: string,

  startDate?: string,
  endDate?: string,
  page: number = 1,
  size: number = 10,
  sort?: string,
  direction?: string
): Promise<MappedOrderSummeries[]> => {
  try {
    const response = await httpInstance.get(`admins/orders/summaries`, {
      searchParams: {
        'search-type': searchType || '',
        search: search || '',
        ...(startDate && { 'start-date': startDate }),
        ...(endDate && { 'end-date': endDate }),
        page: page,
        size: size,
        sort: sort || '',
        direction: direction || '',
      },
    })
    const result: OrderSummeriesRes = await response.json()

    if (result && result.data && result.data.orders) {
      const mappedOrders: MappedOrderSummeries[] = result.data.orders.map(
        (order) => ({
          orderId: order.id,
          orderNumber: order.order_number,
          name: order.name,
          phone: order.phone_number,
          status: order.status,
          price: order.predicted_price,
          orderDate: order.apply_date,
          quantity: order.documents.total_count,
        })
      )
      return mappedOrders
    }
    return []
  } catch (error) {
    console.error('Error fetching user details:', error)
    return []
  }
}
