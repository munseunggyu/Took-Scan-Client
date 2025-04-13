'use client'

import UserDetailModal from '@/app/_components/UserDetailModal'
import type { ColumnDef } from '@tanstack/react-table'
import { Icon } from '@tookscan/components'
import { CheckButton } from '@tookscan/components/ui/CheckButton'
import { useModal } from '@tookscan/hooks'
import { usePhoneFormatter } from './usePhoneFormatter'

interface Option {
  userId: string
  serialId: string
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

export const MemberColumns = (
  onSelectMember: (userId: string, isSelected: boolean) => void,
): ColumnDef<Option>[] => {
  const { formatPhoneNumber } = usePhoneFormatter()
  return [
    {
      accessorKey: 'isChecked',
      enableSorting: false,
      size: 50,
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
          onClick={() => {
            row.toggleSelected()
            onSelectMember(row.original.userId, !row.getIsSelected())
          }}
          size="lg"
        />
      ),
    },
    // {
    //   accessorKey: 'userId',
    //   header: '유저 아이디',
    //   enableHiding: true,
    //   enableSorting: false,
    //   cell: ({ row }) => <div>{row.getValue('userId')}</div>,
    // },
    {
      accessorKey: 'serialId',
      header: '아이디',
      enableSorting: false,
      cell: ({ row }) => <div>{row.getValue('serialId')}</div>,
    },
    {
      accessorKey: 'name',
      header: '이름',
      enableSorting: false,
      size: 80,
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
      cell: ({ row }) => {
        const rawPhone = row.getValue('phone')
        return <div>{formatPhoneNumber(String(rawPhone))}</div>
      },
    },
    {
      accessorKey: 'email',
      header: '이메일',
      size: 200,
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
      size: 120,
      cell: ({ row }) => {
        const value = row.getValue('totalCharge')
        return <div>{Number(value).toLocaleString()}</div>
      },
    },
    {
      accessorKey: 'orderCount',
      header: '주문횟수',
      size: 90,
      enableSorting: false,
      cell: ({ row }) => <div>{row.getValue('orderCount')}</div>,
    },
    {
      accessorKey: 'memo',
      header: '메모',
      enableSorting: false,
      cell: ({ row }) => {
        const { openModal, closeModal } = useModal()

        const handlePencilClick = () => {
          openModal(
            <UserDetailModal
              userId={row.original.userId}
              onClose={closeModal}
              onSuccess={() => {
                closeModal()
              }}
            />,
          )
        }

        return (
          <div className="flex items-center justify-between">
            <div>{row.getValue('memo')}</div>
            <button onClick={handlePencilClick}>
              <Icon
                id="pencil"
                width={27}
                height={26}
                className="text-blue-primary"
              />
            </button>
          </div>
        )
      },
    },
  ]
}
