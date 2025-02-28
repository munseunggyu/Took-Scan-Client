import type { PaymentReq, PaymentRes } from '@/types'
import { httpInstance } from '@tookscan/config'

export const loadTossPayments = async ({
  order,
  paymentKey,
  amount,
}: PaymentReq): Promise<PaymentRes> => {
  console.log('req', { order, paymentKey, amount })

  const response = await httpInstance.post('payments', {
    json: {
      order_number: order,
      payment_key: paymentKey,
      amount,
    },
  })

  return response.json()
}
