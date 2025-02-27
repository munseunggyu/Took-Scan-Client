'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { CheckButton } from '@tookscan/components/ui/CheckButton'

interface Option {
  bookId: string
  pages: number
  recoveryOption: string
  price: number
  additionalPrice: number
  scan: string
  scanButton: string
  isChecked: boolean
}

export const ParticularColumns: ColumnDef<Option>[] = [
  {
    accessorKey: 'isChecked',
    header: ({ table }) => (
      <CheckButton
        isChecked={table.getIsAllPageRowsSelected()}
        onClick={() => table.toggleAllPageRowsSelected()}
        size="lg"
      />
    ),
    cell: ({ row }) => (
      <CheckButton
        isChecked={row.getIsSelected()}
        onClick={() => row.toggleSelected()}
        size="lg"
      />
    ),
    size: 50,
  },
  {
    accessorKey: 'bookId',
    header: '책별명',
    cell: ({ row }) => <div>{row.getValue('bookId')}</div>,
  },
  {
    accessorKey: 'pages',
    header: '페이지수',
    cell: ({ row }) => <div>{row.getValue('pages')}</div>,
  },

  {
    accessorKey: 'recoveryOption',
    header: '복구옵션',
    cell: ({ row }) => (
      <div className="flex w-fit items-center justify-center rounded-lg bg-blue-secondary p-[0.5rem] text-blue-primary">
        {row.getValue('recoveryOption')}
      </div>
    ),
  },
  {
    accessorKey: 'price',
    header: '가격',
    cell: ({ row }) => <div>{row.getValue('price')}</div>,
  },
  {
    accessorKey: 'additionalPrice',
    header: '추가금액',
    cell: ({ row }) => <div>{row.getValue('additionalPrice')}</div>,
  },

  {
    accessorKey: 'scan',
    header: '스캔결과',
    cell: ({ row }) => (
      <div className="text-red-500">{row.getValue('scan')}</div>
    ),
  },
  {
    accessorKey: 'scanButton',
    header: '스캔버튼',
    cell: ({ row }) => (
      <button className="rounded bg-blue-500 px-3 py-1 text-white">
        {row.getValue('scanButton')}
      </button>
    ),
  },
]
