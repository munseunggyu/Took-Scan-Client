import { ParticularColumns } from '../../Columns/ParticularColumns'
import { DataTable } from '../DataTable'

interface Particular {
  bookId: string
  pages: number
  recoveryOption: string
  price: number
  additionalPrice: number
  scan: string
  scanButton: string
  isChecked: boolean
}

interface ParticularTableProps {
  data: Particular[]
}

export const ParticularTable = ({ data }: ParticularTableProps) => (
  <DataTable data={data} columns={ParticularColumns} />
)
