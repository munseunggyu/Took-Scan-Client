'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { Icon } from '@tookscan/components'
import { CheckButton } from '@tookscan/components/ui/CheckButton'

interface Option {
  orderId: string
  name: string
  phone: string
  quantity: number
  status: string
  buttonText: string
  isChecked: boolean
}

export const RestoreColumns: ColumnDef<Option>[] = [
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
    accessorKey: 'orderId',
    header: '주문번호',
    cell: ({ row }) => <div>{row.getValue('id')}</div>,
  },
  {
    accessorKey: 'name',
    header: '이름',
    cell: ({ row }) => <div>{row.getValue('name')}</div>,
  },

  {
    accessorKey: 'phone',
    header: '전화번호',
    cell: ({ row }) => <div>{row.getValue('phone')}</div>,
  },
  {
    accessorKey: 'quantity',
    header: '상품수량',
    cell: ({ row }) => (
      <div className="flex h-6 w-6 items-center justify-center rounded-full border border-blue-primary bg-blue-secondary text-blue-primary">
        {row.getValue('quantity')}
      </div>
    ),
  },
  {
    accessorKey: 'status',
    header: '주문상태',
    cell: ({ row }) => (
      <div className="flex flex-row">
        {' '}
        <Icon id="yellowCheck" width={27} height={26} />
        {row.getValue('status')}
      </div>
    ),
  },

  {
    accessorKey: 'buttonText',
    header: '작업확인',
    cell: ({ row }) => (
      <button className="rounded bg-blue-500 px-3 py-1 text-white">
        {row.getValue('buttonText')}
      </button>
    ),
  },
]
