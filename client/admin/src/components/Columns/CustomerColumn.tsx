'use client'

import type { Customer } from '@/api/account/types'
import type { ColumnDef } from '@tanstack/react-table'
import { AdminButton, Icon } from '@tookscan/components'
import { useRouter } from 'next/navigation'
import { usePhoneFormatter } from './usePhoneFormatter'

export const CustomerColumn = (): ColumnDef<Customer>[] => {
  const router = useRouter()
  const { formatPhoneNumber } = usePhoneFormatter()
  return [
    {
      accessorKey: 'provider',
      header: '가입 방식',
      enableSorting: false,
      size: 100,
      cell: ({ row }) => <div>{row.getValue('provider')}</div>,
    },
    {
      accessorKey: 'name',
      header: '이름',
      enableSorting: false,
      size: 80,
      cell: ({ row }) => <div>{row.getValue('name')}</div>,
    },
    {
      accessorKey: 'phone_number',
      header: '휴대폰 번호',
      enableSorting: false,
      cell: ({ row }) => {
        const rawPhone = row.getValue('phone_number')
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
      accessorKey: 'total_order_count',
      header: () => {
        return <IconHeader text="누적주문건수" />
      },
      size: 120,
      enableSorting: false,
      cell: ({ row }) => <div>{row.getValue('total_order_count')}</div>,
    },
    {
      accessorKey: 'total_payment_amount',
      header: () => <IconHeader text="누적주문금액" />,
      size: 120,
      enableSorting: false,
      cell: ({ row }) => <div>{row.getValue('total_payment_amount')}</div>,
    },
    {
      accessorKey: 'total_order_document_count',
      header: () => <IconHeader text="누적주문책수" />,
      size: 120,
      enableSorting: false,
      cell: ({ row }) => (
        <div>{row.getValue('total_order_document_count')}</div>
      ),
    },
    {
      accessorKey: 'sign_up_date',
      header: () => <IconHeader text="가입일" />,
      enableSorting: false,
      cell: ({ row }) => <div>{row.getValue('sign_up_date')}</div>,
    },
    {
      accessorKey: 'memo',
      header: '메모',
      enableSorting: false,
      cell: ({ row }) => {
        // const { openModal, closeModal } = useModal()

        // const handlePencilClick = () => {
        //   openModal(
        //     <UserDetailModal
        //       userId={row.original.userId}
        //       onClose={closeModal}
        //       onSuccess={() => {
        //         closeModal()
        //       }}
        //     />
        //   )
        // }

        return (
          <div className="flex items-center justify-between">
            <div>{row.getValue('memo')}</div>
            <button>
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
    {
      accessorKey: 'id',
      header: '관리',
      enableSorting: false,
      cell: ({ row }) => {
        const id = row.getValue('id')

        return (
          <div className="flex gap-2">
            <AdminButton
              onClick={() => router.push(`/customers/${id}`)}
              size="sm"
              variant="secondary"
              color="primary"
            >
              상세
            </AdminButton>
            <AdminButton
              onClick={() => router.push(`/customers/${id}/edit`)}
              size="sm"
              variant="secondary"
              color="primary"
            >
              수정
            </AdminButton>
          </div>
        )
      },
    },
  ]
}

// icon과 같이 있는 header 컴포넌트
function IconHeader({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2">
      <div>{text}</div>
      <Icon
        id={'chevrons-down'}
        className="text-text-alternative"
        width={17}
        height={17}
      />
    </div>
  )
}
