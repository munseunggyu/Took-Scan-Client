import type { RestoreTableOption } from '@/types/api'
import { RestoreColumns } from '../../Columns/RestoreColumns'
import { DataTable } from '../DataTable'

interface RestoreTableProps {
  data: RestoreTableOption[]
  setSelectedOrder: React.Dispatch<React.SetStateAction<number[]>>
  handleAllSelect: () => void
}

export const RestoreTable = ({
  data,
  setSelectedOrder,
  handleAllSelect,
}: RestoreTableProps) => (
  <DataTable
    data={data}
    columns={RestoreColumns({ setSelectedOrder, handleAllSelect })}
  />
)
