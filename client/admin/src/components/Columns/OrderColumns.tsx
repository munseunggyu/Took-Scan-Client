'use client'

import { postOrderMemo } from '@/api/orders/apis'

import CountRow from '@/app/_components/CountRow'
import type { Document, OrderOverView } from '@/types/api'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { ColumnDef } from '@tanstack/react-table'
import { OrderStatusTag } from '@tookscan/components'
import { formatWon } from '@tookscan/utils'
import Link from 'next/link'
import React from 'react'
import MemoEditModal from '@/app/_components/UserDetailModal'
import { useModal } from '@tookscan/hooks'

export const OrderColumns = (): ColumnDef<OrderOverView>[] => {
  const { openModal, closeModal } = useModal()
  const queryClient = useQueryClient()

  // 주문 메모 저장 mutation
  const updateOrderMemoMutation = useMutation({
    mutationFn: ({
      orderId,
      content,
      isAsInProgress,
    }: {
      orderId: string
      content: string
      isAsInProgress: boolean
    }) => postOrderMemo(orderId, content, isAsInProgress),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders', 'list'] })
    },
    onError: (error) => {
      console.error('Error updating order memo:', error)
    },
  })

  return [
    // 주문번호
    {
      accessorKey: 'order_number',
      header: '주문번호',
      cell: ({ row }) => {
        const orderId = row.original.order_id
        const orderNumber = row.getValue('order_number')
        const status = row.getValue('order_status')
        return (
          <Link
            href={`/orders/list/${orderId}?orderNumber=${String(orderNumber)}&status=${status}`}
            className="text-blue-700 underline"
          >
            {String(orderNumber)}
          </Link>
        )
      },
    },
    // 주문자
    {
      accessorKey: 'name',
      header: '주문자',
      cell: ({ row }) => <div>{row.getValue('name')}</div>,
    },
    // 주문일
    {
      accessorKey: 'order_date',
      header: '주문일',
      cell: ({ row }) => row.getValue('order_date') ?? '-',
    },
    // 결제일
    {
      accessorKey: 'payment_date',
      header: '결제일',
      cell: ({ row }) => row.getValue('payment_date') ?? '-',
    },
    // 예상금액
    {
      accessorKey: 'predicted_price',
      header: '예상 금액',
      cell: ({ row }) =>
        row.getValue('predicted_price')
          ? formatWon(row.getValue('predicted_price'))
          : '-',
    },
    // 결제금액
    {
      accessorKey: 'payment_amount',
      header: '결제 금액',
      cell: ({ row }) =>
        row.getValue('payment_amount')
          ? formatWon(row.getValue('payment_amount'))
          : '-',
    },
    // 상품수량
    {
      accessorKey: 'documents',
      header: '상품수량',
      cell: ({ row }) => {
        const documents = row.getValue('documents') as
          | { total_count: number; documents: Document[] }
          | undefined
        if (!documents || typeof documents !== 'object') return '-'
        return (
          <CountRow
            total_count={documents.total_count}
            documents={documents.documents}
          />
        )
      },
    },
    // 주문상태
    {
      accessorKey: 'order_status',
      header: '주문 상태',
      cell: ({ row }) => (
        <OrderStatusTag status={row.getValue('order_status')} />
      ),
    },
    // 관리(버튼/태그)
    {
      accessorKey: 'manage',
      header: '관리',
      cell: ({ row }) => {
        // 예시: 도착확인, 메일전송, PDF업로드 등 상황별 버튼/태그
        const status = row.getValue('order_status')
        if (status === 'COMPANY_ARRIVED')
          return (
            <span className="rounded bg-yellow-100 px-2 py-1 text-yellow-600">
              도착 확인
            </span>
          )
        if (status === 'ALL_COMPLETED')
          return (
            <span className="rounded bg-green-100 px-2 py-1 text-green-600">
              작업 완료
            </span>
          )
        if (status === 'SCAN_IN_PROGRESS')
          return (
            <span className="rounded bg-blue-100 px-2 py-1 text-blue-600">
              메일 전송
            </span>
          )
        if (status === 'PAYMENT_WAITING')
          return (
            <span className="rounded bg-gray-100 px-2 py-1 text-gray-600">
              결제 대기
            </span>
          )
        return <span>-</span>
      },
    },
    // PDF 발송일
    {
      accessorKey: 'pdf_send_date',
      header: 'PDF 발송일',
      cell: ({ row }) => row.getValue('pdf_send_date') ?? '-',
    },

    // 원데이 스캔
    {
      accessorKey: 'is_one_day_scan',
      header: '원데이 스캔',
      cell: ({ row }) => (row.getValue('is_one_day_scan') ? 'O' : 'X'),
    },
    // 복원여부
    {
      accessorKey: 'has_recovery_option',
      header: '복원 여부',
      cell: ({ row }) =>
        row.getValue('has_recovery_option') ? (
          <span className="rounded bg-purple-100 px-2 py-1 text-purple-600">
            복원 완료
          </span>
        ) : (
          '-'
        ),
    },
    // 운송장번호
    {
      accessorKey: 'tracking_number',
      header: '운송장 번호',
      cell: ({ row }) => row.getValue('tracking_number') ?? '-',
    },
    // AS/기타메모
    {
      accessorKey: 'memo',
      header: 'AS/기타 메모',
      cell: ({ row }) => {
        const isAsInProgress = row.original.is_as_in_progress
        const memo = row.getValue('memo') as string | undefined
        const orderId = row.original.order_id

        const handleEditClick = () => {
          openModal(
            <MemoEditModal
              type="order"
              id={orderId}
              initialMemo={memo || ''}
              initialIsAsInProgress={isAsInProgress}
              onSave={(content, isAsInProgress) => {
                updateOrderMemoMutation.mutate({
                  orderId,
                  content,
                  isAsInProgress: isAsInProgress || false,
                })
              }}
              onClose={closeModal}
            />
          )
        }

        return (
          <div className="flex items-center gap-2">
            {isAsInProgress && (
              <span className="rounded bg-red-100 px-2 py-1 text-xs text-red-600">
                AS 필요
              </span>
            )}
            <span className="max-w-[100px] overflow-hidden text-ellipsis whitespace-nowrap">
              {memo || '-'}
            </span>
            <button
              className="text-text-normal underline"
              onClick={handleEditClick}
            >
              편집
            </button>
          </div>
        )
      },
    },
  ]
}
