import { httpInstance } from '@tookscan/config'

export const sendPDFFile = async (id: string): Promise<void> => {
  const response = await httpInstance.post(`admins/orders/${id}/send-pdfs`)
  return response.json()
}

export const postOrderMemo = async (
  orderId: string,
  content: string
): Promise<void> => {
  const response = await httpInstance.post(`admins/orders/${orderId}/memo`, {
    json: {
      content,
    },
  })
  return response.json()
}
