import type { ColumnDef } from '@tanstack/react-table'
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

const changeDocumentsData = (
  name: string,
  value: number | string,
  id: number,
) => {
  return {
    name,
    value,
    id,
  }
}

export const ParticularTable = ({
  data,
  onSelectDocument,
}: ParticularTableProps) => (
  <DataTable
    data={data}
    columns={
      ParticularColumns(
        onSelectDocument,
        false,
        changeDocumentsData,
      ) as ColumnDef<Particular>[]
    }
  />
)
