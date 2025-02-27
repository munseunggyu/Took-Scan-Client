'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { Icon } from '@tookscan/components'
import { CheckButton } from '@tookscan/components/ui/CheckButton'
import React from 'react'
import { OrderStatusTag } from '../../../../../packages/components/ui/Tag/OrderPaymentsTag' // 태그 컴포넌트 import
import type { OrderStatus } from '../../../../../packages/types/order' // OrderStatus 타입 import

interface Option {
  orderId: string
  status: OrderStatus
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
    header: '고객주문번호',
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('orderId')}</div>,
  },
  {
    accessorKey: 'status',
    header: '주문상태',
    enableSorting: false,
    cell: ({ row }) => <OrderStatusTag status={row.getValue('status')} />, // 태그 적용
  },
  {
    accessorKey: 'price',
    header: '주문금액',
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('price')}</div>,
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
    accessorKey: 'adress',
    header: '주소',
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('adress')}</div>,
  },
  {
    accessorKey: 'waybill',
    header: '운송장번호',
    enableSorting: false,
    // 운송장번호 입력/편집 로직
    cell: ({ row }) => {
      // 편집 중 여부
      const [isEditing, setIsEditing] = React.useState(false)
      // 운송장번호 값 (초기값: row에서 가져옴)
      const [waybillValue, setWaybillValue] = React.useState(
        row.getValue<number>('waybill')?.toString() ?? ''
      )

      // 연필 아이콘 클릭 시
      const handlePencilClick = () => {
        setIsEditing(true)
      }

      // 체크 아이콘 클릭 시
      const handleCheckClick = () => {
        // 1) 필요하다면 여기서 API 호출 or 상위 컴포넌트로 값 전달
        // 2) 편집 모드 해제
        setIsEditing(false)
      }

      return (
        <div className="flex items-center justify-between">
          {isEditing ? (
            <input
              type="text"
              className="border px-2 py-1"
              value={waybillValue}
              onChange={(e) => setWaybillValue(e.target.value)}
            />
          ) : (
            <span>{waybillValue}</span>
          )}

          {isEditing ? (
            // 편집 모드일 때 = 체크 아이콘
            <button onClick={handleCheckClick}>
              <Icon id="blueCheck" width={27} height={26} />
            </button>
          ) : (
            <>
              <button onClick={handlePencilClick}>
                <Icon id="pencil" width={27} height={26} />
              </button>
            </>
          )}
        </div>
      )
    },
  },
]
