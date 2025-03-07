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
  sort_order?: number
}
