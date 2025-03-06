import type { OrderBriefsRes } from '@/types/api'
import { httpInstance } from '@tookscan/config'

export const orderBriefs = async (): Promise<OrderBriefsRes> => {
  const response = await httpInstance.get('admins/orders/briefs')
  return response.json()
}
