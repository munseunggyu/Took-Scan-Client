'use client'

import CountRow from '@/app/_components/CountRow'
import type { ColumnDef } from '@tanstack/react-table'
import { OrderStatusTag } from '@tookscan/components'
import { CheckButton } from '@tookscan/components/ui/CheckButton'
import type { OrderStatus } from '@tookscan/types'
import { postOrderStatus } from '../../api/order'
import { usePhoneFormatter } from './usePhoneFormatter'

import type { Document } from '@/types/api'
import Link from 'next/link'
interface Option {
  orderId: string
  orderNumber: string
  name: string
  phone: string
  quantity: number
  status: OrderStatus
  price: number
  orderDate: string
  buttonText: string
  isChecked: boolean
}

export const CompanyDeliverColumns = (
  onSelectOrder: (orderId: string, isSelected: boolean) => void,
  onSingleStatusChange: (orderId: string) => void,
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
      cell: ({ row }) => {
        const isSelected = row.getIsSelected()
        return (
          <CheckButton
            isChecked={isSelected}
            onClick={() => {
              row.toggleSelected()
              onSelectOrder(row.original.orderId, !isSelected)
            }}
            size="lg"
          />
        )
      },
    },
    {
      accessorKey: 'orderId',
      header: '주문아이디',
      enableSorting: true,
      cell: ({ row }) => <div>{row.getValue('orderId')}</div>,
    },
    {
      accessorKey: 'orderNumber',
      header: '주문번호',
      enableSorting: true,
      cell: ({ row }) => {
        const orderId = row.getValue('orderId')
        const orderNumber = row.getValue('orderNumber')
        const status = row.getValue('status')

        return (
          <Link
            href={`/orders/list/${orderId}?orderNumber=${orderNumber}&status=${status}`}
            className="underline"
          >
            {row.getValue('orderNumber')}
          </Link>
        )
      },
    },
    {
      accessorKey: 'name',
      header: '이름',
      enableSorting: false,
      size: 80,
      cell: ({ row }) => <div>{row.getValue('name')}</div>,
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
      accessorKey: 'documents',
      header: '상품수량',
      size: 90,
      enableSorting: false,
      cell: ({ row }) => {
        const documents = row.getValue('documents') as {
          total_count: number
          documents: Document[]
        }
        return (
          <CountRow
            total_count={documents.total_count}
            documents={documents.documents}
          />
        )
      },
    },
    {
      accessorKey: 'status',
      header: '도착상태',
      enableSorting: false,
      cell: ({ row }) => <OrderStatusTag status={row.getValue('status')} />,
    },
    {
      accessorKey: 'price',
      header: '예상금액',
      enableSorting: false,
      cell: ({ row }) => {
        const value = row.getValue('price')
        return <div>{Number(value).toLocaleString()}</div>
      },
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
        const handleClick = async () => {
          try {
            // 단건 API 호출: 해당 주문을 COMPANY_ARRIVED 상태로 변경
            const response = await postOrderStatus(
              [row.original.orderId],
              'COMPANY_ARRIVED' as OrderStatus,
            )
            if (response.success === true) {
              // API 성공 시, 부모 컴포넌트의 콜백을 호출하여 UI 갱신
              onSingleStatusChange(row.original.orderId)
            } else {
              console.error('API 호출 실패:', response)
            }
          } catch (error) {
            console.error('Error updating order status:', error)
          }
        }

        return (
          <button
            onClick={handleClick}
            className="rounded bg-blue-primary px-[1.25rem] py-[0.62rem] text-white"
          >
            {row.getValue('buttonText')}
          </button>
        )
      },
    },
  ]
}
