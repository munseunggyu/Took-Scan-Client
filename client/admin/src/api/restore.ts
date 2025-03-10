import type { SearchType } from '@/types'
import type { RecoveryRes, RestoreSummaryRes } from '@/types/api'
import { httpInstance } from '@tookscan/config'
import type { OrderStatus } from '@tookscan/types'

export const deliveriesSummary = async ({
  page,
  size = 10,
  searchQuery,
  startDate,
  endDate,
  searchType,
}: SearchType): Promise<RestoreSummaryRes> => {
  const response = await httpInstance.get('admins/deliveries/summaries', {
    searchParams: {
      page,
      size,
      search: searchQuery ?? '',
      ...(startDate && { 'start-date': startDate }),
      ...(endDate && { 'end-date': endDate }),
      ...(searchType && { 'search-type': searchType }),
    },
  })
  return response.json()
}

export const postChangeOrderStatus = async ({
  order_ids,
  status,
}: {
  order_ids: number[]
  status: OrderStatus
}): Promise<RecoveryRes> => {
  const response = await httpInstance.post('admins/orders/status', {
    json: {
      order_ids,
      status,
    },
  })
  return {
    ...response.json(),
    order_ids,
  }
}
