import type {
  Common,
  EasyPaymentProvider,
  PaymentMethod,
} from '@tookscan/types'

export type PaymentRes = Common<{
  payment_result: boolean
  order_number: string
  approved_at: string
  method: PaymentMethod
  easy_payment_provider: EasyPaymentProvider
  total_amount: 0
  fail_reason: string
}>

export interface PaymentReq {
  order: string
  paymentKey: string
  amount: string | number
}
