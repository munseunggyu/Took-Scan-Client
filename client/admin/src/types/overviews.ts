// 추후 client/user/src/types/api/overviews.ts 와 병합할 것

import type { Common } from '@tookscan/types'

export enum TermsType {
  SIGN_UP = 'SIGN_UP',
  SCAN = 'SCAN',
}

export interface Term {
  id: number
  type: TermsType
  title: string
  content: string
  is_required: boolean
  is_visible: boolean
  sort_order: number
}

export type TermsResponse = Common<{ terms: Term[] }>

// 약관 추가 API 응답 값
export type TermPostResponse = Common<{ id: number }>
