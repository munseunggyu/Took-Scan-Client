import type { SearchType } from '@/types'
import type {
  OrderBriefsRes,
  OrderOverViewRes,
  StaticSummaryRes,
} from '@/types/api'
import { httpInstance } from '@tookscan/config'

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

export const getOrderOverviews = async ({
  page,
  size = 10,
  searchQuery,
  startDate,
  endDate,
  searchType,
}: SearchType): Promise<OrderOverViewRes> => {
  const response = await httpInstance.get('admins/orders/overviews', {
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
