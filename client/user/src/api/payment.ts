import type { PaymentReq, PaymentRes } from '@/types'
import { httpInstance } from '@tookscan/config'

export const loadTossPayments = async ({
  order,
  amount,
}: PaymentReq): Promise<PaymentRes> => {
  const response = await httpInstance.post('payments', {
    json: {
      order_number: order,
      amount,
    },
  })
  if (!response.ok) {
    const error = await response.json()
    throw error
  }

  return response.json()
}
