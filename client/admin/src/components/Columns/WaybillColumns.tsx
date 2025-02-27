'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { Icon } from '@tookscan/components'
import { CheckButton } from '@tookscan/components/ui/CheckButton'

interface Option {
  orderId: string
  status: string
  price: number
  name: string
  phone: string
  adress: string
  waybill: number
  isChecked: boolean
}

export const WaybillColumns: ColumnDef<Option>[] = [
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
    accessorKey: 'price',
    header: '주문금액',
    cell: ({ row }) => <div>{row.getValue('price')}</div>,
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
    accessorKey: 'adress',
    header: '주소',
    cell: ({ row }) => <div>{row.getValue('adress')}</div>,
  },
  {
    accessorKey: 'waybill',
    header: '운송장번호',
    cell: ({ row }) => <div>{row.getValue('waybill')}</div>,
  },
]
