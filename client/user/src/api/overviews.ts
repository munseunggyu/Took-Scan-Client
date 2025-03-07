import type { TermsResponse } from '@/types'
import { httpInstance } from '@tookscan/config'
import type { Term, TermsType } from '@tookscan/types'

export const fetchTerms = async (type: TermsType): Promise<Term[]> => {
  const response = await httpInstance
    .get(`users/terms/overviews?type=${type}`)
    .json<TermsResponse>()

  return response.data.terms
}
