import type { RestoreTableOption } from '@/types/api'
import { RestoreColumns } from '../../Columns/RestoreColumns'
import { DataTable } from '../DataTable'

export const RestoreTable = ({ data }: { data: RestoreTableOption[] }) => (
  <DataTable data={data} columns={RestoreColumns} />
)
