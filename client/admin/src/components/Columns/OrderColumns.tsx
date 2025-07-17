'use client'

import { postOrderStatus } from '@/api/orders/apis'
import { orderSearchParams } from '@/app/(afterLogin)/_hooks'
import CountRow from '@/app/_components/CountRow'
import DirectionDropDown from '@/app/_components/DirectionDropDown'
import type { Document, OrderOverView } from '@/types/api'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { ColumnDef } from '@tanstack/react-table'
import { Icon, OrderStatusTag, PaymentLabel } from '@tookscan/components'
import { Checkbox } from '@tookscan/components/ui/Checkbox'
import type { OrderStatus, PaymentMethod } from '@tookscan/types'
import { formatWon } from '@tookscan/utils'
import Link from 'next/link'
import React, { useEffect } from 'react'
import DropDown from '../DropDownOld'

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
    // 주문번호
    {
      accessorKey: 'order_number',
      header: '주문번호',
      cell: ({ row }) => {
        const orderId = row.getValue('order_id')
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
      accessorKey: 'expected_amount',
      header: '예상 금액',
      cell: ({ row }) =>
        row.getValue('expected_amount')
          ? formatWon(row.getValue('expected_amount'))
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
      accessorKey: 'pdf_sent_date',
      header: 'PDF 발송일',
      cell: ({ row }) => row.getValue('pdf_sent_date') ?? '-',
    },

    // 원데이 스캔
    {
      accessorKey: 'one_day_scan',
      header: '원데이 스캔',
      cell: ({ row }) => (row.getValue('one_day_scan') ? 'O' : 'O'), // 예시: 실제 값에 따라 O/X
    },
    // 복원여부
    {
      accessorKey: 'restored',
      header: '복원 여부',
      cell: ({ row }) =>
        row.getValue('restored') ? (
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
        const memo = row.getValue('memo')
        return (
          <div className="flex items-center gap-2">
            {typeof memo === 'string' ? memo : '-'}
            <button className="text-blue-400 underline">편집</button>
          </div>
        )
      },
    },
  ]
}
