import type { OrderStatus } from '../../../../../../packages/types/order' // OrderStatus 타입 import
import { WaybillColumns } from '../../Columns/WaybillColumns'
import { DataTable } from '../DataTable'

interface Waybill {
  orderId: number
  orderNumber: string
  name: string
  phone: string
  status: OrderStatus
  totalCharge: number
  address: string
  waybill: number
}
interface WaybillTableProps {
  data: Waybill[]
}

export const WaybillTable = ({ data }: WaybillTableProps) => (
  <DataTable data={data} columns={WaybillColumns} />
)
