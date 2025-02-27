import type { OrderStatus } from '../../../../../../packages/types/order'
import { CompanyDeliverColumns } from '../../Columns/CompanyDeliverColumns'
import { DataTable } from '../DataTable'

interface CompanyDeliver {
  orderId: string
  name: string
  phone: string
  quantity: number
  status: OrderStatus
  price: number
  orderDate: string
  buttonText: string
  isChecked: boolean
}

interface CompanyDeliverTableProps {
  data: CompanyDeliver[]
}

export const CompanyDeliverTable = ({ data }: CompanyDeliverTableProps) => (
  <DataTable data={data} columns={CompanyDeliverColumns} />
)
