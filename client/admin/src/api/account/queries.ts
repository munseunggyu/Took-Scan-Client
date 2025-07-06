import { useQuery } from '@tanstack/react-query'
import { accountKeys, getCustomerOverview, type CustomerParams } from '.'

// queries
export const useCustomerSummaries = (params: CustomerParams) => {
  return useQuery({
    queryKey: accountKeys.summaries(params),
    queryFn: () => getCustomerOverview(params),
  })
}
