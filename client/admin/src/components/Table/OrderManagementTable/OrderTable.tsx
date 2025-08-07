import type { OrderOverView } from '@/api/orders'
import { OrderColumns } from '@/components/Columns/OrderColumns'
import { DataTable } from '../DataTable'

interface RestoreTableProps {
  data: OrderOverView[]
}

export const OrderTable = ({ data }: RestoreTableProps) => (
  <DataTable
    data={data}
    columns={OrderColumns({
      selectedStatus: '',
      onStatusChange: () => {},
      isStatusDropdownOpen: false,
      onStatusDropdownToggle: () => {},
      selectedOrders: [],
      onOrderSelect: () => {},
      onSelectAll: () => {},
      showCheckbox: false,
    })}
  />
)
