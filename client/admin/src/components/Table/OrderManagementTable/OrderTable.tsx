import { OrderColumns } from '@/components/Columns/OrderColumns'
import type { OrderOverView } from '@/types/api'
import { DataTable } from '../DataTable'

interface RestoreTableProps {
  data: OrderOverView[]
}

export const OrderTable = ({ data }: RestoreTableProps) => (
  <DataTable data={data} columns={OrderColumns()} />
)
