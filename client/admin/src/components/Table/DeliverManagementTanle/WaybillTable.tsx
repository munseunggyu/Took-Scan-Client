import type { OrderStatus } from '@tookscan/types'
import { WaybillColumns } from '../../Columns/WaybillColumns'
import { DataTable } from '../DataTable'

interface Waybill {
  orderId: string
  orderNumber: string
  name: string
  phone: string
  status: OrderStatus
  totalCharge: number
  address: string
  waybill: number
  delivery_id: number
}

interface WaybillTableProps {
  data: Waybill[]
}

export const WaybillTable = ({ data }: WaybillTableProps) => (
  <DataTable data={data} columns={WaybillColumns} />
)
