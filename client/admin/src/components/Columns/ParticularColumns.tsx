'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { CheckButton } from '@tookscan/components/ui/CheckButton'
import React from 'react'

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
    enableSorting: false,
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
    enableSorting: false,
    cell: ({ row }) => (
      <div className="text-red-500">{row.getValue('scan')}</div>
    ),
  },
  {
    accessorKey: 'scanButton',
    header: '스캔버튼',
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
          {row.getValue('scanButton')}
        </button>
      )
    },
  },
]
