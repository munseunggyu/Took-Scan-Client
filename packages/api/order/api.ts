import { httpInstance } from '@tookscan/config'
import type { EstimateOrderPriceRequest, EstimateOrderPriceResponse } from '.'

export const estimateOrderPrice = async (
  body: EstimateOrderPriceRequest
): Promise<EstimateOrderPriceResponse> => {
  const response = await httpInstance.post('orders/estimate', {
    json: {
      ...body,
    },
  })
  return response.json()
}
