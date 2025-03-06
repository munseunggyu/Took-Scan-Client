'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { Icon } from '@tookscan/components'
import { CheckButton } from '@tookscan/components/ui/CheckButton'
import React from 'react'

interface Option {
  id: string
  name: string
  group: string
  phone: string
  email: string
  joinDate: string
  totalCharge: number
  orderCount: number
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

    cell: ({ row }) => {
      const [isEditing, setIsEditing] = React.useState(false)

      const [memoValue, setMemoValue] = React.useState(
        row.getValue<number>('memo')?.toString() ?? ''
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
              value={memoValue}
              onChange={(e) => setMemoValue(e.target.value)}
            />
          ) : (
            <span>{memoValue}</span>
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
