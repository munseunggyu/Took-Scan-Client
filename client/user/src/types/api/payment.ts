import type { Common } from '@tookscan/types'

export type PaymentRes = Common<null>

export interface PaymentReq {
  order: string
  paymentKey: string
  amount: string | number
}
