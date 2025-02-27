'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { Icon } from '@tookscan/components'
import { CheckButton } from '@tookscan/components/ui/CheckButton'
import React from 'react'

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
    accessorKey: 'orderId',
    header: '주문번호',
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('orderId')}</div>,
  },
  {
    accessorKey: 'name',
    header: '이름',
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('name')}</div>,
  },

  {
    accessorKey: 'phone',
    header: '전화번호',
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('phone')}</div>,
  },
  {
    accessorKey: 'quantity',
    header: '상품수량',
    enableSorting: false,
    cell: ({ row }) => (
      <div className="flex h-6 w-6 items-center justify-center rounded-full border border-blue-primary bg-blue-secondary text-blue-primary">
        {row.getValue('quantity')}
      </div>
    ),
  },
  {
    accessorKey: 'status',
    header: '주문상태',
    enableSorting: false,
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
    enableSorting: false,
    cell: ({ row }) => {
      // 이 버튼을 클릭했는지 여부를 로컬 상태로 관리
      const [isClicked, setIsClicked] = React.useState(false)

      // 클릭 시 색상을 토글
      const handleClick = () => {
        setIsClicked((prev) => !prev)
      }

      return (
        <button
          onClick={handleClick}
          className={[
            'rounded px-[1.25rem] py-[0.62rem]',
            isClicked
              ? 'bg-gray-200 text-gray-500'
              : 'bg-blue-primary text-white',
          ].join(' ')}
        >
          {row.getValue('buttonText')}
        </button>
      )
    },
  },
]
