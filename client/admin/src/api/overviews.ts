// 추후 client/user/src/api/overviews.ts 와 병합할 것 - url이 다름
import type { TermsResponse, TermsType } from '@/types'
import { httpInstance } from '@tookscan/config'

export const fetchTerms = async (type: TermsType): Promise<TermsResponse> => {
  const response = await httpInstance.get('admins/terms/overviews', {
    searchParams: {
      type
    }
  })

  return response.json()
}