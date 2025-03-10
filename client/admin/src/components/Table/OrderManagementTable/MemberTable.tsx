// MemberTable.tsx
import { MemberColumns } from '../../Columns/MemberColumn'
import { DataTable } from '../DataTable'

interface Member {
  userId: string
  serialId: string
  name: string
  group: string
  phone: string
  email: string
  joinDate: string
  totalCharge: number
  orderCount: number
  memo: string
  isChecked: boolean
}

interface MemberTableProps {
  data: Member[]
}

interface MemberTableProps {
  data: Member[]
  onSelectMember: (userId: string, isSelected: boolean) => void
}

export const MemberTable = ({ data, onSelectMember }: MemberTableProps) => (
  <DataTable data={data} columns={MemberColumns(onSelectMember)} />
)
