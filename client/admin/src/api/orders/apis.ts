import { httpInstance } from '@tookscan/config'
import type { Common, OrderStatus, PageInfo, ScanStatus } from '@tookscan/types'
import type {
  MappedOrderSummaries,
  OrderBriefsRes,
  OrderDeliveryRes,
  OrderDetailDocumentsRes,
  OrderDetailRes,
  OrderOverViewRes,
  OrderScanBriefsRes,
  OrderSearchType,
  OrderStatusRes,
  OrderSummariesRes,
  PaymentRes,
  PdfResponse,
  RealDocument,
  StaticSummaryRes,
} from '.'

export const getOrderDetailDocuments = async (
  orderId: string
): Promise<OrderDetailDocumentsRes> => {
  const response = await httpInstance.get(
    `admins/orders/${orderId}/documents/overviews`
  )
  return response.json()
}

export const getOrderDeliverOverviews = async (
  orderId: string
): Promise<OrderDeliveryRes> => {
  const response = await httpInstance.get(
    `admins/orders/${orderId}/delivery/overview`
  )
  return response.json()
}

export const orderBriefs = async (): Promise<OrderBriefsRes> => {
  const response = await httpInstance.get('admins/orders/briefs')
  return response.json()
}

export const orderScanBriefs = async (
  id: string
): Promise<OrderScanBriefsRes> => {
  const response = await httpInstance.get(`admins/orders/${id}/brief`)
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

export const getOrderSummaries = async ({
  searchType,
  searchQuery,
  startDate,
  endDate,
  page,
  size,
  sort,
  direction,
}: {
  searchType?: string
  searchQuery?: string
  startDate?: string
  endDate?: string
  page: number
  size: number
  sort?: string
  direction?: string
}): Promise<{
  orders: MappedOrderSummaries[]
  page_info: PageInfo
} | null> => {
  try {
    const response = await httpInstance.get(`admins/orders/summaries`, {
      searchParams: {
        ...(searchType && { 'search-type': searchType }),
        ...(searchQuery && { search: searchQuery }),
        ...(startDate && { 'start-date': startDate }),
        ...(endDate && { 'end-date': endDate }),
        page: page,
        size: size,
        ...(sort && { sort: sort }),
        ...(direction && { direction: direction }),
      },
    })
    const result: OrderSummariesRes = await response.json()

    if (result && result.data && result.data.orders) {
      const mappedOrders: MappedOrderSummaries[] = result.data.orders.map(
        (order) => ({
          orderId: order.id,
          orderNumber: order.order_number,
          name: order.name,
          phone: order.phone_number,
          status: order.status,
          price: order.predicted_price,
          orderDate: order.apply_date,
          quantity: order.documents.total_count,
          documents: order.documents,
        })
      )
      return {
        orders: mappedOrders,
        page_info: result.data.page_info,
      }
    }
    return null
  } catch (error) {
    console.error('Error fetching user details:', error)
    return null
  }
}
export const postOrderStatus = async (
  order_ids: string[],
  status: OrderStatus
): Promise<OrderStatusRes> => {
  const response = await httpInstance.post(`admins/orders/status`, {
    json: {
      order_ids,
      status,
    },
  })
  return response.json()
}

export const deleteOrder = async (orderIds: string[]): Promise<void> => {
  await httpInstance.delete(`admins/orders`, {
    json: {
      orderIds,
    },
  })
}
export const getOrderOverviews = async ({
  page,
  size = 10,
  searchQuery,
  startDate,
  endDate,
  searchType,
  sort,
  direction,
  orderStatus,
}: OrderSearchType): Promise<OrderOverViewRes> => {
  const response = await httpInstance.get('admins/orders/overviews', {
    searchParams: {
      page,
      size,
      search: searchQuery ?? '',
      ...(startDate && { 'start-date': startDate }),
      ...(endDate && { 'end-date': endDate }),
      ...(searchType && { 'search-type': searchType }),
      ...(sort && { sort: sort }),
      ...(direction && { direction: direction }),
      ...(orderStatus && { 'order-status': orderStatus }),
    },
  })
  return response.json()
}

export const getOrderDetailOverviews = async (
  orderId: string
): Promise<OrderDetailRes> => {
  const response = await httpInstance.get(
    `admins/orders/${orderId}/documents/overviews`
  )
  return response.json()
}
export const deleteDocuments = async (
  document_ids: number[]
): Promise<void> => {
  await httpInstance.delete(`admins/documents`, {
    json: {
      document_ids,
    },
  })
}
export const putDocuments = async (
  orderId: string,
  documents: RealDocument[],
  delivery_price: number
): Promise<void> => {
  await httpInstance.put(`admins/orders/${orderId}/documents`, {
    json: {
      documents: documents.map((prev) => {
        if (typeof prev.id === 'number') {
          return {
            name: prev.name,
            page_count: prev.page_count,
            recovery_option: prev.recovery_option,
            additional_price: prev.additional_price,
          }
        }
        return {
          id: prev.id,
          name: prev.name,
          page_count: prev.page_count,
          recovery_option: prev.recovery_option,
          additional_price: prev.additional_price,
        }
      }),
      delivery_price,
    },
  })
}

export const postOrderScan = async (
  documentId: string
): Promise<
  Common<{
    data: null
  }>
> => {
  const response = await httpInstance.post(
    `admins/documents/${documentId}/scan`
  )

  return response.json()
}

export const getPaymentOverview = async (id: string): Promise<PaymentRes> => {
  const response = await httpInstance.get(
    `admins/orders/${id}/payments/overviews`
  )
  return response.json()
}

export const getScanStatus = async (
  documentId: string
): Promise<
  Common<{
    status: ScanStatus
  }>
> => {
  const response = await httpInstance.get(
    `admins/documents/${documentId}/scan-status`
  )
  return response.json()
}

export const getPdf = async (documentId: string): Promise<PdfResponse> => {
  const response = await httpInstance.get(`admins/documents/${documentId}/pdfs`)

  return response.json()
}

// 수동 파일 등록
export const manualPdf = async (documentId: string, file: File) => {
  const formData = new FormData()
  formData.append('file', file)
  const response = await httpInstance.post(
    `admins/documents/${documentId}/pdfs`,
    {
      body: formData,
    }
  )

  return response.json()
}

// 주문 메모 작성/수정
export const postOrderMemo = async (
  orderId: string,
  content: string,
  isAsInProgress: boolean
): Promise<Common<{ data: null }>> => {
  const response = await httpInstance.post(`admins/orders/${orderId}/memo`, {
    json: {
      content,
      is_as_in_progress: isAsInProgress,
    },
  })
  return response.json()
}

// 타입 선언 Statics.tsx에서 사용
export interface Statistic {
  year_month: string
  page_view_count: number
  visitant_count: number
  sign_up_count: number
  order_count: number
  sales: number
}

export interface StatisticsApiResponse {
  data?: {
    statistics?: Statistic[]
  }
}

// 관리자 통계 조회
export const getAdminStatistics = async ({
  startYearMonth,
  endYearMonth,
}: {
  startYearMonth: string
  endYearMonth: string
}): Promise<StatisticsApiResponse> => {
  const response = await httpInstance.get('admins/statistics/summaries', {
    searchParams: {
      'start-year-month': startYearMonth,
      'end-year-month': endYearMonth,
    },
  })
  return response.json()
}
