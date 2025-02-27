'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { CheckButton } from '@tookscan/components/ui/CheckButton'
import React from 'react'
import { OrderStatusTag } from '../../../../../packages/components/ui/Tag/OrderPaymentsTag' // 태그 컴포넌트 import
import type { OrderStatus } from '../../../../../packages/types/order'

interface Option {
  orderId: string
  name: string
  phone: string
  quantity: number
  status: OrderStatus
  price: number
  orderDate: string
  buttonText: string
  isChecked: boolean
}

export const CompanyDeliverColumns: ColumnDef<Option>[] = [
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
    enableSorting: true,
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
    header: '도착상태',
    enableSorting: false,
    cell: ({ row }) => <OrderStatusTag status={row.getValue('status')} />, //태그적용
  },

  {
    accessorKey: 'price',
    header: '예상금액',
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('price')}</div>,
  },
  {
    accessorKey: 'orderDate',
    header: '주문일자',
    enableSorting: true,
    cell: ({ row }) => <div>{row.getValue('orderDate')}</div>,
  },
  {
    accessorKey: 'buttonText',
    header: '확인버튼',
    enableSorting: false,
    cell: ({ row }) => {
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
