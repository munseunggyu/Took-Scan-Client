import { useQuery } from '@tanstack/react-query'
import {
  accountKeys,
  getCustomerDetail,
  getCustomerOverview,
  type CustomerParams,
} from '.'

// queries
export const useCustomerSummaries = (params: CustomerParams) => {
  return useQuery({
    queryKey: accountKeys.summaries(params),
    queryFn: () => getCustomerOverview(params),
  })
}

export const useCustomerDetail = (id: string) => {
  return useQuery({
    queryKey: accountKeys.detail(id),
    queryFn: () => getCustomerDetail(id),
    enabled: !!id, // id가 있을 때만 쿼리 실행
  })
}
