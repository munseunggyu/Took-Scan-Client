import type { ScanStatus } from '@tookscan/types'
import { ParticularColumns } from '../../Columns/ParticularColumns'
import { DataTable } from '../DataTable'

interface Particular {
  id: number
  bookId: string
  pages: number
  recoveryOption: string
  price: number
  additionalPrice: number
  scan: ScanStatus
  scanButton: string
  isChecked: boolean
}

interface ParticularTableProps {
  data: Particular[]
  onSelectDocument: (documentId: number, isSelected: boolean) => void
}

export const ParticularTable = ({
  data,
  onSelectDocument,
}: ParticularTableProps) => (
  <DataTable data={data} columns={ParticularColumns(onSelectDocument)} />
)
