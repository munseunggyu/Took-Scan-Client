import type { SearchType } from '@/types'
import type { RestoreSummaryRes } from '@/types/api'
import { httpInstance } from '@tookscan/config'

export const deliveriesSummary = async ({
  page,
  size = 10,
  search,
  startDate,
  endDate,
  searchType,
}: SearchType): Promise<RestoreSummaryRes> => {
  const response = await httpInstance.get('admins/deliveries/summaries', {
    searchParams: {
      page,
      size,
      ...(search && { search }),
      ...(startDate && { 'start-date': startDate }),
      ...(endDate && { 'end-date': endDate }),
      ...(searchType && { 'search-type': searchType }),
    },
  })
  return response.json()
}
