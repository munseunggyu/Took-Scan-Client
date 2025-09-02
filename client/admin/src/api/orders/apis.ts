/* eslint-disable max-lines */

import { httpInstance } from '@tookscan/config'
import type { Common, OrderStatus, PageInfo, ScanStatus } from '@tookscan/types'
import type {
  GetPdfUploadStatusRes,
  MappedOrderSummaries,
  OrderBriefsRes,
  OrderDeliveryRes,
  OrderDetailRes,
  OrderOverViewRes,
  OrderPatchUserInfoPayload,
  OrderScanBriefsRes,
  OrderSearchType,
  OrderStatusRes,
  OrderSummariesRes,
  PaymentRes,
  PdfResponse,
  PostPaymentInfoPayload,
  PostUploadRes,
  RealDocument,
  StaticSummaryRes,
} from '.'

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
      order_ids: order_ids.map((id) => parseInt(id, 10)),
      status,
    },
  })
  return response.json()
}

export const deleteOrder = async (orderIds: string[]): Promise<void> => {
  await httpInstance.patch(`admins/orders/cancel`, {
    json: {
      orderIds: orderIds,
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
  isInProgress,
  isOneDayScan,
  hasRecoveryOption,
  isAsInProgress,
  customerKey,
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
      ...(isInProgress !== undefined && { 'is-in-progress': isInProgress }),
      ...(isOneDayScan !== undefined && { 'is-one-day-scan': isOneDayScan }),
      ...(hasRecoveryOption !== undefined && {
        'has-recovery-option': hasRecoveryOption,
      }),
      ...(isAsInProgress !== undefined && {
        'is-as-in-progress': isAsInProgress,
      }),
      ...(customerKey && { 'customer-key': customerKey }),
    },
  })
  return response.json()
}

export const getOrderDetail = async (
  orderId: string
): Promise<OrderDetailRes> => {
  const response = await httpInstance.get(`admins/orders/${orderId}/details`)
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

// 주문 상품 수정
export const putDocuments = async (
  orderId: string,
  documents: RealDocument[],
  isOneDayScan: boolean,
  delivery_price: number
): Promise<void> => {
  const response = await httpInstance.put(`admins/orders/${orderId}`, {
    json: {
      documents,
      is_one_day_scan: isOneDayScan,
      delivery_price,
    },
  })
  if (!response.ok) {
    const error = await response.json()
    throw error
  }
  return response.json()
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
export const manualPdf = async (
  documentId: string,
  file_names: string[]
): Promise<
  Common<{
    uploads: PostUploadRes[]
  }>
> => {
  const response = await httpInstance.post(
    `admins/documents/${documentId}/pdfs`,
    {
      json: {
        file_names,
      },
    }
  )
  if (!response.ok) {
    const error = await response.json()
    throw error
  }

  return response.json()
}

// presigned url 요청
export const putPresignedUrl = async (
  upload: PostUploadRes,
  file: File,
  onProgress?: (progress: number) => void
) => {
  try {
    // Presigned URL에서 제공받은 헤더만 사용 (서버에서 생성한 헤더와 정확히 일치해야 함)
    const headers: Record<string, string> = {}

    // 서버에서 제공한 헤더들을 그대로 사용
    Object.entries(upload.headers).forEach(([key, value]) => {
      headers[key] = value
    })

    // XMLHttpRequest를 사용하여 업로드 진행률 추적
    return new Promise<Response>((resolve, reject) => {
      const xhr = new XMLHttpRequest()

      // 업로드 진행률 이벤트 리스너
      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) {
          const progress = Math.round((event.loaded / event.total) * 100)
          onProgress?.(progress)
        }
      })

      // 요청 완료 이벤트 리스너
      xhr.addEventListener('load', () => {
        const response = new Response(xhr.response, {
          status: xhr.status,
          statusText: xhr.statusText,
        })
        resolve(response)
      })

      // 에러 이벤트 리스너
      xhr.addEventListener('error', () => {
        reject(new Error('업로드 실패'))
      })

      // 요청 설정
      xhr.open('PUT', upload.url)

      // 헤더 설정
      Object.entries(headers).forEach(([key, value]) => {
        xhr.setRequestHeader(key, value)
      })

      // 업로드 시작
      xhr.send(file)
    })
  } catch (error) {
    console.error('presigned URL 업로드 실패:', error)
    throw error
  }
}

// 관리자 PDF 업로드 상태 조회
export const getPdfUploadStatus = async (
  pdfId: string
): Promise<Common<GetPdfUploadStatusRes>> => {
  const response = await httpInstance.get(
    `admins/orders/documents/pdfs/${pdfId}/upload-status`
  )
  return response.json()
}

// 관리자 PDF 다운로드
export const downloadPdf = async (documentId: string): Promise<void> => {
  const response = await httpInstance.get(`admins/documents/${documentId}/pdfs`)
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
  applied_count: number
  arrived_count: number
  completed_count: number
  discarded_count: number
  spring_count: number
  raw_count: number
  spring_average_page_count: number
  raw_average_page_count: number
  discard_average_page_count: number
  spring_average_document_price: number
  raw_average_document_price: number
  discard_average_document_price: number
}

export interface StatisticsApiResponse {
  success: boolean
  data: {
    today_visitant_count: number
    today_page_view_count: number
    statistics: Statistic[]
    total_statistics: {
      discarded_count: number
      spring_count: number
      raw_count: number
      spring_average_page_count: number
      raw_average_page_count: number
      discard_average_page_count: number
      spring_average_document_price: number
      raw_average_document_price: number
      discard_average_document_price: number
    }
  }
  error?: {
    code: number
    message: string
  }
}

// 관리자 통계 조회
export const getAdminStatistics = async ({
  startYearMonth,
  endYearMonth,
  isApplied,
  isArrived,
  isCompleted,
}: {
  startYearMonth?: string
  endYearMonth?: string
  isApplied?: boolean
  isArrived?: boolean
  isCompleted?: boolean
}): Promise<StatisticsApiResponse> => {
  const params: Record<string, string | boolean> = {
    ...(isApplied !== undefined && { 'is-applied': isApplied }),
    ...(isArrived !== undefined && { 'is-arrived': isArrived }),
    ...(isCompleted !== undefined && { 'is-completed': isCompleted }),
  }

  // 날짜가 있을 때만 파라미터에 추가
  if (startYearMonth) {
    params['start-year-month'] = startYearMonth
  }
  if (endYearMonth) {
    params['end-year-month'] = endYearMonth
  }

  const response = await httpInstance.get('admins/statistics/summaries', {
    searchParams: params,
  })
  const json = (await response.json()) as StatisticsApiResponse
  return json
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

export const sendPDF = async (id: string): Promise<void> => {
  await httpInstance.post(`admins/orders/${id}/send-pdfs`, {
    json: {},
  })
}

export const sendPDFFile = async (id: string): Promise<void> => {
  const response = await httpInstance.post(`admins/orders/${id}/send-pdfs`)
  return response.json()
}

export const postChangeOrderStatus = async ({
  order_ids,
  status,
}: {
  order_ids: string[]
  status: OrderStatus
}): Promise<{
  order_ids: string[]
}> => {
  const response = await httpInstance.post('admins/orders/status', {
    json: {
      order_ids: order_ids.map((id) => parseInt(id, 10)),
      status,
    },
  })
  return {
    ...response.json(),
    order_ids,
  }
}

// Terms 관련 타입 정의
export interface Term {
  id: string
  type: string
  title: string
  content: string
  is_required: boolean
  is_visible: boolean
  sort_order: number
}

export interface TermsResponse {
  success: boolean
  data: {
    terms: Term[]
  }
}

export interface TermPostResponse {
  error?: boolean
  data: {
    id: string
  }
}

// Terms 관련 API
export const fetchTerms = async (type: string): Promise<TermsResponse> => {
  const response = await httpInstance.get('admins/terms/overviews', {
    searchParams: {
      type,
    },
  })

  return response.json()
}

export const putTerms = async (terms: Term[]) => {
  return httpInstance.put('admins/terms', {
    json: {
      terms,
    },
  })
}

export const postTerms = async (term: {
  type: string
  title: string
  content: string
  is_required: boolean
  is_visible: boolean
}): Promise<TermPostResponse> => {
  const response = await httpInstance.post('admins/terms', {
    json: term,
  })

  return response.json()
}

// 결제 요청
export const patchPaymentRequest = async (id: string): Promise<void> => {
  const response = await httpInstance.patch(
    `admins/orders/${id}/payment-requests`
  )
  return response.json()
}

// 운송장 등록
export const patchTracking = async (payload: {
  delivery_id: string
  tracking_number: string
}): Promise<void> => {
  const response = await httpInstance.patch(
    `admins/deliveries/${payload.delivery_id}/tracking-number`,
    {
      json: payload,
    }
  )
  return response.json()
}

// 일괄 업체 도착
export const postCompanyArrived = async (orderIds: string[]): Promise<void> => {
  const response = await httpInstance.patch('admins/orders/company-arrived', {
    json: {
      orderIds: orderIds,
    },
  })
  return response.json()
}

// 일괄 메일 전송 (스캔완료 → 복원작업/작업완료)
export const sendBulkPDF = async (orderIds: string[]): Promise<unknown> => {
  const response = await httpInstance.post('admins/orders/bulk-send-pdfs', {
    json: { order_ids: orderIds },
  })
  return response.json()
}

// 일괄 복원 완료
export const postRecoveryCompleted = async (
  orderIds: string[]
): Promise<unknown> => {
  const response = await httpInstance.patch(
    'admins/orders/recovery-completed',
    {
      json: {
        orderIds: orderIds,
      },
    }
  )
  return response.json()
}

// 배송지 정보 수정
export const patchOrderUserInfo = async (
  delivery_id: string,
  payload: OrderPatchUserInfoPayload
): Promise<void> => {
  const response = await httpInstance.put(`admins/deliveries/${delivery_id}`, {
    json: payload,
  })
  if (!response.ok) {
    const error = await response.json()
    throw error
  }
  return response.json()
}

//
/**
 * 결제 정보 등록
 * 주문 상태 변경 시 결제 완료로 변경하기 위해서 결제 정보 등록
 * @param orderId
 * @param payload
 * @returns
 */
export const postPaymentInfo = async ({
  order_id,
  total_amount,
  approved_at,
  method,
}: PostPaymentInfoPayload): Promise<void> => {
  const response = await httpInstance.post(`admins/payments`, {
    json: {
      order_id: order_id,
      total_amount: total_amount,
      approved_at: approved_at,
      method: method,
    },
  })
  return response.json()
}

// 주문 상태 변경 - 도착확인 (주문완료 → 업체도착)
export const confirmArrival = async (
  orderIds: string[]
): Promise<{
  success: boolean
  data: object
  error?: {
    code: number
    message: string
  }
}> => {
  const response = await httpInstance.patch('admins/orders/company-arrived', {
    json: { order_ids: orderIds },
  })
  return response.json()
}

// 주문 상태 변경 - 메일전송 (스캔완료 → 복원작업)
export const sendMail = async (
  orderId: string
): Promise<{
  success: boolean
  data: object
  error?: {
    code: number
    message: string
  }
}> => {
  const response = await httpInstance.post(`admins/orders/${orderId}/send-pdfs`)
  return response.json()
}

// 주문 상태 변경 - 복원완료 (복원작업 → 택배대기)
export const completeRecovery = async (
  orderIds: string[]
): Promise<{
  success: boolean
  data: object
  error?: {
    code: number
    message: string
  }
}> => {
  const response = await httpInstance.patch(
    'admins/orders/recovery-completed',
    {
      json: {
        orderIds: orderIds.map((id) => parseInt(id, 10)),
      },
    }
  )
  return response.json()
}

// 관리자 주문 일괄 취소
export const cancelOrders = async (
  orderIds: string[]
): Promise<{
  success: boolean
  data: object
  error?: {
    code: number
    message: string
  }
}> => {
  const response = await httpInstance.patch('admins/orders/cancel', {
    json: {
      orderIds: orderIds,
    },
  })
  return response.json()
}

// 주문 상태 변경 - 결제요청 (업체도착 → 결제대기)
export const requestPayment = async (
  orderIds: string[]
): Promise<{
  success: boolean
  data: object
  error?: {
    code: number
    message: string
  }
}> => {
  const response = await httpInstance.post('admins/orders/status', {
    json: {
      order_ids: orderIds.map((id) => parseInt(id, 10)),
      status: 'PAYMENT_WAITING',
    },
  })
  return response.json()
}

// 주문 상태 변경 - 스캔완료 (스캔작업 → 스캔완료)
export const completeScan = async (
  orderIds: string[]
): Promise<{
  success: boolean
  data: object
  error?: {
    code: number
    message: string
  }
}> => {
  const response = await httpInstance.post('admins/orders/status', {
    json: {
      order_ids: orderIds.map((id) => parseInt(id, 10)),
      status: 'SCAN_COMPLETED',
    },
  })
  return response.json()
}

// 주문 상태 변경 - 복원작업 (스캔완료 → 복원작업)
export const startRecovery = async (
  orderIds: string[]
): Promise<{
  success: boolean
  data: object
  error?: {
    code: number
    message: string
  }
}> => {
  const response = await httpInstance.post('admins/orders/status', {
    json: {
      order_ids: orderIds.map((id) => parseInt(id, 10)),
      status: 'RECOVERY_IN_PROGRESS',
    },
  })
  return response.json()
}

// 주문 상태 변경 - 택배대기 (복원완료 → 택배대기)
export const startPostWaiting = async (
  orderIds: string[]
): Promise<{
  success: boolean
  data: object
  error?: {
    code: number
    message: string
  }
}> => {
  const response = await httpInstance.post('admins/orders/status', {
    json: {
      order_ids: orderIds.map((id) => parseInt(id, 10)),
      status: 'POST_WAITING',
    },
  })
  return response.json()
}

// 주문 상태 변경 - 작업완료 (택배대기 → 작업완료)
export const completeOrder = async (
  orderIds: string[]
): Promise<{
  success: boolean
  data: object
  error?: {
    code: number
    message: string
  }
}> => {
  const response = await httpInstance.post('admins/orders/status', {
    json: {
      order_ids: orderIds.map((id) => parseInt(id, 10)),
      status: 'ALL_COMPLETED',
    },
  })
  return response.json()
}

// 관리자 PDF 삭제
export const deletePdf = async (pdfId: string): Promise<void> => {
  const response = await httpInstance.delete(
    `admins/orders/documents/pdf/${pdfId}`
  )
  if (!response.ok) {
    const error = await response.json()
    throw error
  }
  return response.json()
}

// 관리자 결제 취소
export const cancelPayment = async (orderId: string): Promise<void> => {
  const response = await httpInstance.patch(
    `admins/orders/${orderId}/cancel-payment`
  )
  return response.json()
}
