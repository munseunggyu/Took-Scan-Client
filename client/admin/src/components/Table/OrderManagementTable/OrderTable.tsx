import { OrderColumns } from '@/components/Columns/OrderColumns'
import type { OrderOverView } from '@/types/api'
import { DataTable } from '../DataTable'

interface RestoreTableProps {
  data: OrderOverView[]
  setSelectedOrder: React.Dispatch<React.SetStateAction<number[]>>
  handleAllSelect: (type: number) => void
  selectedOrder: number[]
}

export const OrderTable = ({
  data,
  setSelectedOrder,
  handleAllSelect,
  selectedOrder,
}: RestoreTableProps) => (
  <DataTable
    data={data}
    columns={OrderColumns({
      setSelectedOrder,
      handleAllSelect,
      selectedOrder,
    })}
  />
)
