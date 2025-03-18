'use client'

import { postOrderStatus } from '@/api'
import { orderSearchParams } from '@/app/(afterLogin)/_hooks'
import CountRow from '@/app/_components/CountRow'
import DirectionDropDown from '@/app/_components/DirectionDropDown'
import type { Document, OrderOverView, PaymentMethod } from '@/types/api'
import { easyPayMapping, PaymentMapping } from '@/utils/order'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { ColumnDef } from '@tanstack/react-table'
import { Icon, OrderStatusTag } from '@tookscan/components'
import { CheckButton } from '@tookscan/components/ui/CheckButton'
import type { OrderStatus } from '@tookscan/types'
import { formatWon } from '@tookscan/utils'
import Link from 'next/link'
import React, { useEffect } from 'react'
import DropDown from '../DropDown'

interface Props {
  setSelectedOrder: React.Dispatch<React.SetStateAction<string[]>>
  handleAllSelect: (type: number) => void
  selectedOrder: string[]
}

export const OrderColumns = ({
  handleAllSelect,
  setSelectedOrder,
  selectedOrder,
}: Props): ColumnDef<OrderOverView>[] => {
  const queryClient = useQueryClient()
  const { searchParams, setSearchParams, onChangeSort } = orderSearchParams()
  const orderStatusList = [
    {
      label: '전체',
      value: 'undefined',
    },
    {
      label: '신청 완료',
      value: 'APPLY_COMPLETED',
    },
    {
      label: '업체 도착',
      value: 'COMPANY_ARRIVED',
    },
    {
      label: '결제 대기',
      value: 'PAYMENT_WAITING',
    },
    {
      label: '결제 완료',
      value: 'PAYMENT_COMPLETED',
    },
    {
      label: '스캔 대기',
      value: 'SCAN_WAITING',
    },
    {
      label: '스캔 중',
      value: 'SCAN_IN_PROGRESS',
    },
    {
      label: '복원 중',
      value: 'RECOVERY_IN_PROGRESS',
    },
    {
      label: '배송 대기',
      value: 'POST_WAITING',
    },
    {
      label: '작업 완료',
      value: 'ALL_COMPLETED',
    },
    {
      label: '취소 접수',
      value: 'CANCEL',
    },
    {
      label: 'A/S 접수',
      value: 'AS',
    },
  ]
  return [
    {
      accessorKey: 'order_id',
      enableSorting: false,
      header: ({ table }) => {
        const isAllChecked = table.getIsAllPageRowsSelected()
        const onClick = () => {
          if (isAllChecked) {
            table.toggleAllPageRowsSelected()
            handleAllSelect(2)
            return
          }
          table.toggleAllPageRowsSelected()
          handleAllSelect(1)
        }
        useEffect(() => {
          if (selectedOrder.length === 0) {
            table.toggleAllPageRowsSelected(false)
          }
        }, [selectedOrder])

        return (
          <CheckButton
            isChecked={table.getIsAllPageRowsSelected()}
            onClick={onClick}
            size="lg"
          />
        )
      },
      cell: ({ row }) => {
        const orderId = row.getValue('order_id') as string
        const isChecked = row.getIsSelected()
        useEffect(() => {
          if (isChecked) {
            setSelectedOrder((prev) => {
              if (prev.includes(orderId)) return prev
              return [...prev, orderId]
            })
            return
          }
          setSelectedOrder((prev) => {
            if (!prev.includes(orderId)) return prev
            return prev.filter((id) => id !== orderId)
          })
        }, [isChecked])
        return (
          <CheckButton
            isChecked={isChecked}
            onClick={() => row.toggleSelected()}
            size="lg"
          />
        )
      },
      size: 50,
    },
    {
      accessorKey: 'order_number',
      header: '주문번호',
      enableSorting: false,
      cell: ({ row }) => {
        const orderId = row.getValue('order_id')
        const orderNumber = row.getValue('order_number')
        const status = row.getValue('order_status')

        return (
          <Link
            href={`/orders/list/${orderId}?orderNumber=${orderNumber}&status=${status}`}
            className="underline"
          >
            {row.getValue('order_number')}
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
      accessorKey: 'documents',
      header: '상품수량',
      enableSorting: false,
      size: 90,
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
      accessorKey: 'payment_amount',
      header: () => {
        return (
          <DirectionDropDown
            onChangeSort={onChangeSort}
            title="결제금액"
            orderType="payment-amount"
            searchParams={searchParams}
          />
        )
      },
      enableSorting: false,
      cell: ({ row }) => {
        const amount = row.getValue('payment_amount') as number
        return <span>{amount ? formatWon(amount) : '-'}</span>
      },
    },
    {
      accessorKey: 'payment_method',
      header: '결제수단',
      enableSorting: false,
      cell: ({ row }) => {
        const paymentMethod = row.getValue('payment_method') as PaymentMethod
        const easy_payment_provider = row.original
          .easy_payment_provider as keyof typeof easyPayMapping
        if (paymentMethod && paymentMethod.startsWith('EASY_PAY')) {
          const key =
            easy_payment_provider.toLowerCase() as keyof typeof easyPayMapping
          const mapped = easyPayMapping[key] || {
            label: easy_payment_provider,
            color: 'text-gray-500',
          }
          return (
            <div>
              간편결제 - <span className={mapped?.color}>{mapped?.label}</span>
            </div>
          )
        }

        const txt = paymentMethod
          ? PaymentMapping[paymentMethod as keyof typeof PaymentMapping]
          : '-'

        return txt
      },
    },
    {
      accessorKey: 'order_status',
      header: () => {
        return (
          <DropDown
            options={orderStatusList}
            onChange={(value) => {
              setSearchParams({
                orderStatus: value as OrderStatus,
              })
            }}
            className="top-[35px]"
          >
            <div className="flex items-center gap-2">
              주문상태
              <Icon
                id="control"
                className="relative bottom-[2px] rotate-180"
                width={16}
                height={16}
              />
            </div>
          </DropDown>
        )
      },
      enableSorting: false,
      cell: ({ row }) => {
        const orderId = row.original.order_id
        const { mutate } = useMutation({
          mutationFn: (value: OrderStatus) => postOrderStatus([orderId], value),
          onSuccess: () => {
            queryClient.invalidateQueries({
              predicate: (query) => {
                const queryKey = query.queryKey
                return queryKey[0] === 'orders' && queryKey[1] === 'list'
              },
            })
          },
        })
        const changeStatus = (value: OrderStatus) => {
          mutate(value)
        }
        return (
          <div>
            <DropDown
              options={orderStatusList.filter(
                (status) => status.value !== 'undefined'
              )}
              onChange={(value) => {
                changeStatus(value as OrderStatus)
              }}
            >
              <div className="flex items-center gap-1">
                <OrderStatusTag status={row.getValue('order_status')} />
                <Icon
                  id="control"
                  className="relative bottom-[2px] rotate-180 text-text-assistive"
                  width={16}
                  height={16}
                />
              </div>
            </DropDown>
          </div>
        )
      },
    },
    {
      accessorKey: 'order_date',
      header: () => {
        return (
          <DirectionDropDown
            onChangeSort={onChangeSort}
            title="주문일자"
            orderType="order-date"
            searchParams={searchParams}
          />
        )
      },
      enableSorting: false,
      cell: ({ row }) => {
        const orderDate = row.getValue('order_date') as string

        return orderDate
      },
    },
    {
      accessorKey: 'payment_date',
      header: () => {
        return (
          <DirectionDropDown
            onChangeSort={onChangeSort}
            title="결제일자"
            orderType="payment-date"
            searchParams={searchParams}
          />
        )
      },
      enableSorting: false,
      cell: ({ row }) => {
        const orderDate = row.getValue('payment_date') as string
        return orderDate ?? '-'
      },
    },
  ]
}
