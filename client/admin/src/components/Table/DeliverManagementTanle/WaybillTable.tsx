import type { OrderStatus } from '../../../../../../packages/types/order' // OrderStatus 타입 import
import { WaybillColumns } from '../../Columns/WaybillColumns'
import { DataTable } from '../DataTable'

interface Waybill {
  orderId: string
  status: OrderStatus
  price: number
  name: string
  phone: string
  adress: string
  waybill: number
  isChecked: boolean
}
interface WaybillTableProps {
  data: Waybill[]
}

export const WaybillTable = ({ data }: WaybillTableProps) => (
  <DataTable data={data} columns={WaybillColumns} />
)
