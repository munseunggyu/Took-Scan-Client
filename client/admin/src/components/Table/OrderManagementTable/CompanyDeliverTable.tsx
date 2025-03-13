import type { OrderStatus } from '@tookscan/types'
import { CompanyDeliverColumns } from '../../Columns/CompanyDeliverColumns'
import { DataTable } from '../DataTable'

interface CompanyDeliver {
  orderId: string
  orderNumber: string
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
  onSelectOrder: (orderId: string, isSelected: boolean) => void
  onSingleStatusChange: (orderId: string) => void
}

export const CompanyDeliverTable = ({
  data,
  onSelectOrder,
  onSingleStatusChange,
}: CompanyDeliverTableProps) => (
  <DataTable
    data={data}
    columns={CompanyDeliverColumns(onSelectOrder, onSingleStatusChange)}
  />
)
