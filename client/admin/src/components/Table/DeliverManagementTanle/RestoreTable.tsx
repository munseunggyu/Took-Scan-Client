import type { RestoreTableOption } from '@/types/api'
import { RestoreColumns } from '../../Columns/RestoreColumns'
import { DataTable } from '../DataTable'

interface RestoreTableProps {
  data: RestoreTableOption[]
  setSelectedOrder: React.Dispatch<React.SetStateAction<number[]>>
  handleAllSelect: (type: number) => void
  selectedOrder: number[]
}

export const RestoreTable = ({
  data,
  setSelectedOrder,
  handleAllSelect,
  selectedOrder,
}: RestoreTableProps) => (
  <DataTable
    data={data}
    columns={RestoreColumns({
      setSelectedOrder,
      handleAllSelect,
      selectedOrder,
    })}
  />
)
