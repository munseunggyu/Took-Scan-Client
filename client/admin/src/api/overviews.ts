// 추후 client/user/src/api/overviews.ts 와 병합할 것 - url이 다름
import type { Term, TermPostResponse, TermsResponse, TermsType } from '@/types'
import { httpInstance } from '@tookscan/config'

export const fetchTerms = async (type: TermsType): Promise<TermsResponse> => {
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

export const postTerms = async (
  term: Pick<Term, 'type' | 'title' | 'content' | 'is_required' | 'is_visible'>,
): Promise<TermPostResponse> => {
  const response = await httpInstance.post('admins/terms', {
    json: term,
  })

  return response.json()
}
