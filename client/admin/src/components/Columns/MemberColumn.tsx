'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { Icon } from '@tookscan/components'
import { CheckButton } from '@tookscan/components/ui/CheckButton'

interface Option {
  id: string
  name: string
  group: string
  phone: string
  email: string
  joinDate: string
  totalCharge: string
  orderCount: string
  memo: string
  isChecked: boolean
}

export const MemberColumns: ColumnDef<Option>[] = [
  {
    accessorKey: 'isChecked',
    enableSorting: false,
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
    accessorKey: 'id',
    header: '아이디',
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('id')}</div>,
  },
  {
    accessorKey: 'name',
    header: '이름',
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('name')}</div>,
  },

  {
    accessorKey: 'group',
    header: '그룹',
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('group')}</div>,
  },

  {
    accessorKey: 'phone',
    header: '전화번호',
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('phone')}</div>,
  },
  {
    accessorKey: 'email',
    header: '이메일',
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('email')}</div>,
  },
  {
    accessorKey: 'joinDate',
    header: '가입일',
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('joinDate')}</div>,
  },
  {
    accessorKey: 'totalCharge',
    header: '누적 주문금액',
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('totalCharge')}</div>,
  },
  {
    accessorKey: 'orderCount',
    header: '주문횟수',
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('orderCount')}</div>,
  },
  {
    accessorKey: 'memo',
    header: '메모',
    enableSorting: false,
    cell: ({ row }) => (
      <div className="flex justify-between">
        {row.getValue('memo')}
        <Icon id="pencil" width={27} height={26} />
      </div>
    ),
  },
]
