import type { OrderBriefsRes, StaticSummaryRes } from '@/types/api'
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
