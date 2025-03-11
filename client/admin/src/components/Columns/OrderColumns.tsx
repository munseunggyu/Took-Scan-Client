'use client'

import type { Document, OrderOverView, PaymentMethod } from '@/types/api'
import { PaymentMapping } from '@/utils/order'
import type { ColumnDef } from '@tanstack/react-table'
import { Icon, OrderStatusTag } from '@tookscan/components'
import { CheckButton } from '@tookscan/components/ui/CheckButton'
import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

interface Props {
  setSelectedOrder: React.Dispatch<React.SetStateAction<number[]>>
  handleAllSelect: (type: number) => void
  selectedOrder: number[]
}

export const OrderColumns = ({
  handleAllSelect,
  setSelectedOrder,
  selectedOrder,
}: Props): ColumnDef<OrderOverView>[] => {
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
        const orderId = row.getValue('order_id') as number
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
      cell: ({ row }) => <div>{row.getValue('order_number')}</div>,
    },
    {
      accessorKey: 'name',
      header: '이름',
      enableSorting: false,
      cell: ({ row }) => <div>{row.getValue('name')}</div>,
    },
    {
      accessorKey: 'documents',
      header: '상품수량',
      enableSorting: false,
      cell: ({ row }) => {
        const documents = row.getValue('documents') as {
          total_count: number
          documents: Document[]
        }
        const [tooltip, setTooltip] = useState({
          visible: false,
          x: 0,
          y: 0,
        })
        const tooltipRef = useRef(null)

        const handleMouseEnter = (
          e: React.MouseEvent<HTMLDivElement, MouseEvent>
        ) => {
          const rect = e.currentTarget.getBoundingClientRect()
          setTooltip({
            visible: true,
            x: rect.left + window.scrollX,
            y: rect.bottom + window.scrollY,
          })
        }

        const handleMouseLeave = () => {
          setTooltip({ ...tooltip, visible: false })
        }

        return (
          <div
            className="relative flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-blue-primary bg-blue-secondary text-blue-primary"
            onMouseOver={(e) => {
              handleMouseEnter(e)
            }}
            onMouseLeave={() => {
              handleMouseLeave()
            }}
          >
            {documents.total_count}
            {tooltip.visible &&
              createPortal(
                <div
                  ref={tooltipRef}
                  className="absolute right-2 flex min-w-[296px] max-w-[350px] flex-col rounded-2xl border border-text-disable bg-white px-2 py-4"
                  style={{
                    position: 'absolute',
                    top: `${tooltip.y}px`,
                    left: `${tooltip.x}px`,
                    zIndex: 10,
                  }}
                >
                  <div className="flex w-full items-center gap-1 border-b border-text-disable py-[10px]">
                    <Icon id="info-circle" width={26} height={26} />{' '}
                    <span>총{documents.total_count}권</span>
                  </div>

                  <div className="mt-1 space-y-1">
                    {documents.documents.map((document, idx) => (
                      <div
                        key={document.name}
                        className="px-4 py-2 text-text-alternative"
                      >
                        {idx + 1}. {document.name} / {document.page_count} Page{' '}
                        / {document.recovery_option} /{' '}
                        {document.price.toLocaleString()}원
                      </div>
                    ))}
                  </div>
                </div>,
                document.body
              )}
          </div>
        )
      },
    },

    {
      accessorKey: 'payment_amount',
      header: '결제금액',
      enableSorting: false,
      cell: ({ row }) => {
        const amount = row.getValue('payment_amount') as number
        return <span>{amount ? amount.toLocaleString() + '원' : '-'}</span>
      },
    },
    {
      accessorKey: 'payment_method',
      header: '결제수단',
      enableSorting: false,
      cell: ({ row }) => {
        const paymentMethod = row.getValue('payment_method') as PaymentMethod

        const txt = paymentMethod
          ? PaymentMapping[paymentMethod as keyof typeof PaymentMapping]
          : '-'

        return txt
      },
    },
    {
      accessorKey: 'order_status',
      header: '주문상태',
      enableSorting: false,
      cell: ({ row }) => (
        <OrderStatusTag status={row.getValue('order_status')} />
      ),
    },
    {
      accessorKey: 'order_date',
      header: '주문일자',
      enableSorting: false,
      cell: ({ row }) => {
        const orderDate = row.getValue('order_date') as string
        return orderDate
      },
    },
    {
      accessorKey: 'payment_date',
      header: '결제일자',
      enableSorting: false,
      cell: ({ row }) => {
        const orderDate = row.getValue('payment_date') as string
        return orderDate ?? '-'
      },
    },
  ]
}
