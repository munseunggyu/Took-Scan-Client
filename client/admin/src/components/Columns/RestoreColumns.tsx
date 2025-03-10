'use client'

import type { Document } from '@/types/api'
import type { ColumnDef } from '@tanstack/react-table'
import { Icon, OrderStatusTag } from '@tookscan/components'
import { CheckButton } from '@tookscan/components/ui/CheckButton'
import React, { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { RestoreColumn } from '../Table/DeliverManagementTanle/RestoreTable'

export const RestoreColumns: ColumnDef<RestoreColumn>[] = [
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
    accessorKey: 'phone_number',
    header: '전화번호',
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('phone_number')}</div>,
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
          className="relative flex h-6 w-6 items-center justify-center rounded-full border border-blue-primary bg-blue-secondary text-blue-primary"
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
                className="absolute right-2 flex min-w-[296px] flex-col rounded-2xl bg-white px-2 py-4"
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

                <ul className="mt-1 space-y-1">
                  {documents.documents.map((document, idx) => (
                    <li
                      key={document.name}
                      className="px-4 py-2 text-text-alternative"
                    >
                      {idx + 1}. {document.name} / {document.page}{' '}
                      {document.recovery_option} / {document.price}
                    </li>
                  ))}
                </ul>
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
    accessorKey: 'buttonText',
    header: '작업확인',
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
          {row.getValue('buttonText')}
        </button>
      )
    },
  },
]
