import { RestoreColumns } from '../../Columns/RestoreColumns'
import { DataTable } from '../DataTable'

interface Restore {
  orderId: string
  name: string
  phone: string
  quantity: number
  status: string
  buttonText: string
  isChecked: boolean
}

interface RestoreTableProps {
  data: Restore[]
}

export const RestoreTable = ({ data }: RestoreTableProps) => (
  <DataTable data={data} columns={RestoreColumns} />
)
