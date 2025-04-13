import { httpInstance } from '@tookscan/config'

export const patchPaymentRequest = async (id: string): Promise<void> => {
  const response = await httpInstance.patch(
    `admins/orders/${id}/payment-requests`,
  )
  return response.json()
}
