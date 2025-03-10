import type { RestoreOrder } from '@/types/api'
import { RestoreColumns } from '../../Columns/RestoreColumns'
import { DataTable } from '../DataTable'
export interface RestoreColumn extends RestoreOrder {
  buttonText: string
  isChecked: boolean
}

export const RestoreTable = ({ data }: { data: RestoreColumn[] }) => (
  <DataTable data={data} columns={RestoreColumns} />
)
