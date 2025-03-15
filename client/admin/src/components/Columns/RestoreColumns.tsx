'use client'

import { useRecovery } from '@/app/(afterLogin)/delivery/restoration/_hooks/useRecovery'
import type { Document, RestoreTableOption } from '@/types/api'
import type { ColumnDef } from '@tanstack/react-table'
import { Icon, OrderStatusTag } from '@tookscan/components'
import { CheckButton } from '@tookscan/components/ui/CheckButton'
import type { OrderStatus } from '@tookscan/types'
import { formatWon } from '@tookscan/utils'
import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { usePhoneFormatter } from './usePhoneFormatter'

interface Props {
  setSelectedOrder: React.Dispatch<React.SetStateAction<string[]>>
  handleAllSelect: (type: number) => void
  selectedOrder: string[]
}

export const RestoreColumns = ({
  handleAllSelect,
  setSelectedOrder,
  selectedOrder,
}: Props): ColumnDef<RestoreTableOption>[] => {
  const { formatPhoneNumber } = usePhoneFormatter()
  return [
    {
      accessorKey: 'isChecked',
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
            href={`/orders/arrival/${orderId}?orderNumber=${orderNumber}&status=${status}`}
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
      accessorKey: 'phone_number',
      header: '전화번호',
      enableSorting: false,
      cell: ({ row }) => {
        const rawPhone = row.getValue('phone_number')
        return <div>{formatPhoneNumber(String(rawPhone))}</div>
      },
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
                        {formatWon(document.price)}원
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
      accessorKey: 'status',
      header: '주문상태',
      enableSorting: false,
      cell: ({ row }) => <OrderStatusTag status={row.getValue('status')} />,
    },
    {
      accessorKey: 'order_id',
      header: '작업확인',
      enableSorting: false,
      cell: ({ row }) => {
        const status = row.getValue('status') as OrderStatus
        const isRecoveryProgress = status === 'RECOVERY_IN_PROGRESS'
        const id = row.getValue('order_id') as string

        const { handleOpenModal } = useRecovery()

        return (
          <button
            onClick={() => handleOpenModal([id])}
            className={[
              'rounded px-[1.25rem] py-[0.62rem]',
              isRecoveryProgress
                ? 'bg-blue-primary text-white'
                : 'bg-gray-200 text-gray-500',
            ].join(' ')}
          >
            복원완료
          </button>
        )
      },
    },
  ]
}
