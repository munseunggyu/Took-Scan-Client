import type { JSX } from 'react'

export enum TermsType {
  SIGN_UP = 'SIGN_UP',
  SCAN = 'SCAN',
}

export interface Term {
  id: number | string
  type: TermsType
  title: string
  content: string | JSX.Element
  is_required: boolean
  is_visible: boolean
  sort_order?: number
}
