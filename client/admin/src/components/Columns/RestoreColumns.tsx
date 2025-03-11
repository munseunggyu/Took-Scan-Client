'use client'

import { useMutateRecovery } from '@/app/(afterLogin)/_hooks/useMutateRecovery'
import recovery_box from '@/assets/images/recovery_box.svg'
import type { Document, RestoreTableOption } from '@/types/api'
import type { ColumnDef } from '@tanstack/react-table'
import { Button, Confirm, Icon, OrderStatusTag } from '@tookscan/components'
import { CheckButton } from '@tookscan/components/ui/CheckButton'
import { useModal } from '@tookscan/hooks'
import type { OrderStatus } from '@tookscan/types'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

interface Props {
  setSelectedOrder: React.Dispatch<React.SetStateAction<number[]>>
  handleAllSelect: () => void
}

export const RestoreColumns = ({
  handleAllSelect,
  setSelectedOrder,
}: Props): ColumnDef<RestoreTableOption>[] => {
  return [
    {
      accessorKey: 'isChecked',
      enableSorting: false,
      header: ({ table }) => {
        const isAllChecked = table.getIsAllPageRowsSelected()
        const onClick = () => {
          if (isAllChecked) {
            table.toggleAllPageRowsSelected()
            setSelectedOrder([])
            return
          }
          table.toggleAllPageRowsSelected()
          handleAllSelect()
        }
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
                        {document.recovery_option} /{' '}
                        {document.price.toLocaleString()}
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
      accessorKey: 'order_id',
      header: '작업확인',
      enableSorting: false,
      cell: ({ row }) => {
        const status = row.getValue('status') as OrderStatus
        const isRecoveryProgress = status === 'RECOVERY_IN_PROGRESS'
        const id = row.getValue('order_id') as number

        const { openModal, closeModal } = useModal()
        const { mutateAsync } = useMutateRecovery()

        const handleChangeOrderStatus = async () => {
          await mutateAsync([id])
          closeModal()
        }

        const handleClick = () => {
          if (!isRecoveryProgress) return
          openModal(
            <Confirm title="복원완료">
              <div className="flex w-full flex-col items-center">
                <Image src={recovery_box} alt="" width={100} height={100} />
                <div className="mt-4 flex flex-col items-center space-y-2">
                  <p className="btn1">복원작업을 완료할까요?</p>
                  <p className="font-[400] text-text-alternative btn2">
                    주문상태를 “발송대기” 상태로 변경합니다.
                  </p>
                </div>
                <div className="mt-[40px] flex w-full gap-x-3">
                  <Button
                    className="w-full cursor-pointer"
                    size="lg"
                    variant="disabled"
                    onClick={closeModal}
                  >
                    취소
                  </Button>
                  <Button
                    className="w-full"
                    size="lg"
                    onClick={handleChangeOrderStatus}
                  >
                    확인
                  </Button>
                </div>
              </div>
            </Confirm>
          )
        }

        return (
          <button
            onClick={handleClick}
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
