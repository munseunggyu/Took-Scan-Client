'use client'

import { postOrderMemo } from '@/api/orders/apis'

import CountRow from '@/app/_components/CountRow'
import type { Document, OrderOverView } from '@/types/api'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { ColumnDef } from '@tanstack/react-table'

import { formatWon } from '@tookscan/utils'
import Link from 'next/link'
import React, { useRef, useEffect, useState } from 'react'
import MemoEditModal from '@/app/_components/UserDetailModal'
import { useModal } from '@tookscan/hooks'

// 주문 상태 매핑
const orderStatusMap: Record<string, string> = {
  APPLY_COMPLETED: '주문완료',
  COMPANY_ARRIVED: '업체도착',
  PAYMENT_WAITING: '결제대기',
  PAYMENT_COMPLETED: '결제완료',
  SCAN_IN_PROGRESS: '스캔작업',
  SCAN_COMPLETED: '스캔완료',
  RECOVERY_IN_PROGRESS: '복원작업',
  POST_WAITING: '택배대기',
  ALL_COMPLETED: '작업완료',
}

// 주문 상태별 색상 스타일
const getStatusStyle = (status: string) => {
  switch (status) {
    case 'APPLY_COMPLETED':
      return 'bg-green-100 text-green-600'
    case 'COMPANY_ARRIVED':
      return 'bg-blue-100 text-blue-600'
    case 'PAYMENT_WAITING':
      return 'bg-yellow-100 text-yellow-600'
    case 'PAYMENT_COMPLETED':
      return 'bg-purple-100 text-purple-600'
    case 'SCAN_IN_PROGRESS':
      return 'bg-orange-100 text-orange-600'
    case 'SCAN_COMPLETED':
      return 'bg-indigo-100 text-indigo-600'
    case 'RECOVERY_IN_PROGRESS':
      return 'bg-pink-100 text-pink-600'
    case 'POST_WAITING':
      return 'bg-gray-100 text-gray-600'
    case 'ALL_COMPLETED':
      return 'bg-green-100 text-green-600'
    default:
      return 'bg-gray-100 text-gray-600'
  }
}

// 주문 상태 드롭다운 컴포넌트
const OrderStatusDropdownHeader = ({
  selectedStatus,
  onStatusChange,
  isOpen,
  onToggle,
  width = 160,
}: {
  selectedStatus: string
  onStatusChange: (status: string) => void
  isOpen: boolean
  onToggle: () => void
  width?: number
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 })

  const statusOptions = [
    { value: 'APPLY_COMPLETED', label: '주문완료' },
    { value: 'COMPANY_ARRIVED', label: '업체도착' },
    { value: 'PAYMENT_WAITING', label: '결제대기' },
    { value: 'PAYMENT_COMPLETED', label: '결제완료' },
    { value: 'SCAN_IN_PROGRESS', label: '스캔작업' },
    { value: 'SCAN_COMPLETED', label: '스캔완료' },
    { value: 'RECOVERY_IN_PROGRESS', label: '복원작업' },
    { value: 'POST_WAITING', label: '택배대기' },
    { value: 'ALL_COMPLETED', label: '작업완료' },
  ]

  // 선택된 옵션 찾기
  const selectedOption = statusOptions.find(
    (option) => option.value === selectedStatus
  )
  const displayText = selectedOption ? selectedOption.label : '주문상태'

  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      setDropdownPosition({
        top: rect.bottom + window.scrollY + 4,
        left: rect.left + window.scrollX,
      })
    }
  }, [isOpen])

  return (
    <>
      <div
        className="relative select-none"
        style={{ minWidth: width, maxWidth: width, width }}
      >
        <button
          ref={buttonRef}
          type="button"
          className={`flex w-full items-center justify-between rounded bg-blue-50 px-3 py-2 hover:bg-blue-100 focus:outline-none ${isOpen ? 'ring-2 ring-blue-200' : ''}`}
          onClick={onToggle}
          tabIndex={0}
        >
          <span>{displayText}</span>
          <svg
            className={`ml-2 h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </div>

      {isOpen && (
        <div
          className="fixed z-[9999] rounded border border-gray-200 bg-white shadow-lg"
          style={{
            top: dropdownPosition.top,
            left: dropdownPosition.left,
            minWidth: width,
            maxWidth: width,
            width,
          }}
        >
          {statusOptions.map((option) => (
            <button
              key={option.value}
              className={`block w-full px-4 py-2 text-left text-sm hover:bg-blue-50 ${option.value === selectedStatus ? 'bg-blue-100 font-bold text-blue-700' : ''}`}
              onClick={() => {
                onStatusChange(option.value)
                onToggle()
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </>
  )
}

export const OrderColumns = ({
  selectedStatus,
  onStatusChange,
  isStatusDropdownOpen,
  onStatusDropdownToggle,
}: {
  selectedStatus: string
  onStatusChange: (status: string) => void
  isStatusDropdownOpen: boolean
  onStatusDropdownToggle: () => void
}): ColumnDef<OrderOverView>[] => {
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
    // 주문상태 (드롭다운 헤더)
    {
      accessorKey: 'order_status',
      header: () => (
        <OrderStatusDropdownHeader
          selectedStatus={selectedStatus}
          onStatusChange={onStatusChange}
          isOpen={isStatusDropdownOpen}
          onToggle={onStatusDropdownToggle}
        />
      ),
      enableSorting: false, // 정렬 비활성화
      cell: ({ row }) => {
        const status = row.getValue('order_status') as string
        const statusText = orderStatusMap[status] || status
        const statusStyle = getStatusStyle(status)
        return (
          <span className={`rounded px-2 py-1 ${statusStyle}`}>
            {statusText}
          </span>
        )
      },
    },
    // 관리(버튼/태그)
    {
      accessorKey: 'manage',
      header: '관리',
      cell: ({ row }) => {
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
