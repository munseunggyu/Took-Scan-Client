import type {
  Common,
  EasyPaymentProvider,
  PaymentMethod,
} from '@tookscan/types'

export type PaymentRes = Common<{
  approved_at: string
  customer_key: string
  easy_payment_provider: EasyPaymentProvider | null
  fail_reason: string | null
  method: PaymentMethod
  order_number: string
  payment_result: boolean
  total_amount: number
}>

export interface PaymentReq {
  order: string
  paymentKey: string
  amount: string | number
}
