'use client'

import { postOrderMemo } from '@/api/orders/apis'

import CountRow from '@/app/_components/CountRow'
import type { Document, OrderOverView } from '@/types/api'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { ColumnDef } from '@tanstack/react-table'

import { formatWon } from '@tookscan/utils'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useRef, useEffect, useState } from 'react'
import MemoEditModal from '@/app/_components/UserDetailModal'
import { useModal } from '@tookscan/hooks'
import { useGetOrderDetail } from '@/api/orders/queries'
import { AdminAltModal } from '@/components/common/AdminAltModal'
import {
  usePostCompanyArrived,
  usePostRecoveryCompleted,
  useSendPDF,
} from '@/api/orders/mutations'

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
  CANCEL: '주문 취소',
}

// 복원 옵션 매핑
const getRecoveryOptionLabel = (option: string) => {
  switch (option) {
    case 'SPRING':
      return '스프링'
    case 'RAW':
      return '낱장'
    case 'DISCARD':
      return '받지 않음'
    default:
      return option
  }
}

// 문서 수량 셀 컴포넌트
const DocumentCountCell = ({
  documents,
  orderId,
}: {
  documents: { total_count: number; documents: Document[] } | undefined
  orderId: string
}) => {
  const [showDocumentModal, setShowDocumentModal] = useState(false)
  const [modalPosition, setModalPosition] = useState({ x: 0, y: 0 })
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseEnter = () => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect()
      let left = rect.left + window.scrollX
      let top = rect.bottom + window.scrollY + 4
      // 화면 오른쪽 오버플로우 방지
      const modalWidth = 350
      if (left + modalWidth > window.innerWidth - 16) {
        left = window.innerWidth - modalWidth - 16
      }
      setModalPosition({ x: left, y: top })
      setShowDocumentModal(true)
    }
  }
  const handleMouseLeave = () => setShowDocumentModal(false)

  if (!documents || typeof documents !== 'object') return <span>-</span>

  return (
    <div>
      <div
        ref={ref}
        className="inline-block cursor-pointer"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <CountRow total_count={documents.total_count} />
      </div>
      <DocumentListModal
        orderId={orderId}
        isOpen={showDocumentModal}
        onClose={() => setShowDocumentModal(false)}
        position={modalPosition}
      />
    </div>
  )
}

// 문서 목록 모달 컴포넌트
const DocumentListModal = ({
  orderId,
  isOpen,
  onClose,
  position,
}: {
  orderId: string
  isOpen: boolean
  onClose: () => void
  position: { x: number; y: number }
}) => {
  const { data, isLoading } = useGetOrderDetail({ orderId })
  const documents = data?.documents || []

  if (!isOpen) return null

  return (
    <div
      className="fixed z-[9999] rounded-xl border-2 bg-white p-4 shadow-xl"
      style={{
        top: position.y,
        left: position.x,
        minWidth: 300,
        maxWidth: 400,
      }}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="h3">
          총 <span className="text-blue-primary">{documents.length}</span>권
        </span>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
          ✕
        </button>
      </div>

      {isLoading ? (
        <div className="py-4 text-center text-gray-500">로딩 중...</div>
      ) : documents.length === 0 ? (
        <div className="py-4 text-center text-gray-500">문서가 없습니다.</div>
      ) : (
        <div className="space-y-2">
          {documents.map((doc: unknown, index: number) => {
            const docData = doc as {
              id: string
              name: string
              page_count: number
              recovery_option: string
              is_ocr_enabled: boolean
              recovery_option_price: number
            }
            return (
              <div key={docData.id} className="body3">
                <span>
                  {index + 1}. {docData.name}
                </span>
                <span className="text-gray-600">
                  {' '}
                  / {docData.page_count} Page
                </span>
                <span className="text-gray-600">
                  {' '}
                  / {getRecoveryOptionLabel(docData.recovery_option)}
                </span>
                {docData.is_ocr_enabled && (
                  <span className="text-blue-600"> / OCR 사용</span>
                )}
                <span className="text-gray-600">
                  {' '}
                  / {formatWon(docData.recovery_option_price)}
                </span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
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
    { value: 'FILE_COMPLETED', label: '파일 작업완료' },
    { value: 'DELIVERY_COMPLETED', label: '택배 작업완료' },
    { value: 'CANCEL', label: '주문 취소' },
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

// 메모 셀 컴포넌트
const MemoCell = ({
  memo,
  isAsInProgress,
  orderId,
  openModal,
  closeModal,
  updateOrderMemoMutation,
}: {
  memo: string | undefined
  isAsInProgress: boolean
  orderId: string
  openModal: (modal: React.ReactNode) => void
  closeModal: () => void
  updateOrderMemoMutation: {
    mutate: (params: {
      orderId: string
      content: string
      isAsInProgress: boolean
    }) => void
  }
}) => {
  const [showPreview, setShowPreview] = React.useState(false)
  const [previewPos, setPreviewPos] = React.useState<{
    x: number
    y: number
  }>({ x: 0, y: 0 })
  const ref = React.useRef<HTMLDivElement>(null)

  const handleMouseEnter = () => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect()
      let left = rect.left + window.scrollX
      let top = rect.bottom + window.scrollY + 4
      // 화면 오른쪽 오버플로우 방지
      const tooltipWidth = 300
      if (left + tooltipWidth > window.innerWidth - 16) {
        left = window.innerWidth - tooltipWidth - 16
      }
      setPreviewPos({ x: left, y: top })
      setShowPreview(true)
    }
  }
  const handleMouseLeave = () => setShowPreview(false)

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
    <div
      className="flex cursor-pointer items-center gap-2"
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {isAsInProgress && (
        <span className="rounded bg-red-100 px-2 py-1 text-xs text-red-600">
          AS 필요
        </span>
      )}
      <span className="max-w-[100px] overflow-hidden text-ellipsis whitespace-nowrap">
        {memo || '-'}
      </span>
      <button className="text-text-normal underline" onClick={handleEditClick}>
        편집
      </button>
      {showPreview && memo && (
        <div
          style={{
            position: 'fixed',
            top: previewPos.y,
            left: previewPos.x,
            zIndex: 9999,
            minWidth: 260,
            maxWidth: 300,
          }}
        >
          <MemoPreviewTooltip memo={memo} isAsInProgress={isAsInProgress} />
        </div>
      )}
    </div>
  )
}

// 미리보기 툴팁 컴포넌트
const MemoPreviewTooltip = ({
  memo,
  isAsInProgress,
}: {
  memo: string
  isAsInProgress?: boolean
}) => (
  <div className="pointer-events-none z-[9999] min-w-[260px] max-w-xs rounded-xl border border-gray-200 bg-white p-4 shadow-xl">
    <div className="mb-2 flex items-center gap-2">
      <span className="h3">메모 미리보기</span>
      <span className="flex-1" />
      {/* 닫기 버튼은 미리보기에는 없음 */}
    </div>
    {isAsInProgress && (
      <span className="mb-2 inline-block rounded bg-red-100 px-2 py-1 text-xs text-red-600">
        AS 필요
      </span>
    )}
    <div className="body3 whitespace-pre-line">{memo}</div>
  </div>
)

export const OrderColumns = ({
  selectedStatus,
  onStatusChange,
  isStatusDropdownOpen,
  onStatusDropdownToggle,
  selectedOrders,
  onOrderSelect,
  onSelectAll,
  showCheckbox,
}: {
  selectedStatus: string
  onStatusChange: (status: string) => void
  isStatusDropdownOpen: boolean
  onStatusDropdownToggle: () => void
  selectedOrders: string[]
  onOrderSelect: (orderId: string) => void
  onSelectAll: () => void
  showCheckbox: boolean
}): ColumnDef<OrderOverView>[] => {
  const { openModal, closeModal } = useModal()
  const queryClient = useQueryClient()
  const router = useRouter()

  const { mutate: postCompanyArrived } = usePostCompanyArrived()
  const { mutate: postRecoveryCompleted } = usePostRecoveryCompleted()

  const { mutate: sendPDF } = useSendPDF()

  // OrderActionButton과 동일한 핸들러 함수들
  const handlePostCompanyArrived = (orderId: string): void => {
    postCompanyArrived([orderId], {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['orders', 'list'] })
      },
    })
  }

  const handlePostRecoveryCompleted = (orderId: string): void => {
    postRecoveryCompleted([orderId], {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['orders', 'list'] })
      },
    })
  }

  const handleSendPDF = (orderId: string): void => {
    sendPDF(orderId, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['orders', 'list'] })
      },
    })
  }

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

  const columns: ColumnDef<OrderOverView>[] = []

  // 체크박스 컬럼 (진행중 상태일 때만 표시)
  if (showCheckbox) {
    columns.push({
      id: 'select',
      header: ({ table }) => {
        // 모든 주문을 대상으로 함
        const allRows = table.getFilteredRowModel().rows
        const allOrderIds = allRows.map((row) => row.original.order_id)

        return (
          <input
            type="checkbox"
            checked={
              selectedOrders.length === allOrderIds.length &&
              selectedOrders.length > 0
            }
            onChange={onSelectAll}
            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
        )
      },
      cell: ({ row }) => {
        const isSelected = selectedOrders.includes(row.original.order_id)

        return (
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => onOrderSelect(row.original.order_id)}
            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
        )
      },
      enableSorting: false,
      enableHiding: false,
    })
  }

  // 기존 컬럼들 추가
  columns.push(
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
      sortingFn: (rowA, rowB) => {
        const dateA = rowA.getValue('order_date') as string
        const dateB = rowB.getValue('order_date') as string

        // 값이 없는 경우를 맨 하단으로
        if (!dateA && !dateB) return 0
        if (!dateA) return 1
        if (!dateB) return -1

        // 날짜 비교
        return new Date(dateA).getTime() - new Date(dateB).getTime()
      },
      enableSorting: true,
    },
    // 결제일
    {
      accessorKey: 'payment_date',
      header: '결제일',
      cell: ({ row }) => row.getValue('payment_date') ?? '-',
      sortingFn: (rowA, rowB) => {
        const dateA = rowA.getValue('payment_date') as string
        const dateB = rowB.getValue('payment_date') as string

        // 값이 없는 경우를 맨 하단으로
        if (!dateA && !dateB) return 0
        if (!dateA) return 1
        if (!dateB) return -1

        // 날짜 비교
        return new Date(dateA).getTime() - new Date(dateB).getTime()
      },
      enableSorting: true,
    },
    // 예상금액
    {
      accessorKey: 'predicted_price',
      header: '예상 금액',
      cell: ({ row }) =>
        row.getValue('predicted_price')
          ? formatWon(row.getValue('predicted_price'))
          : '-',
      sortingFn: (rowA, rowB) => {
        const priceA = rowA.getValue('predicted_price') as number
        const priceB = rowB.getValue('predicted_price') as number

        // 값이 없는 경우를 맨 하단으로
        if (!priceA && !priceB) return 0
        if (!priceA) return 1
        if (!priceB) return -1

        // 금액 비교
        return priceA - priceB
      },
      enableSorting: true,
    },
    // 결제금액
    {
      accessorKey: 'payment_amount',
      header: '결제 금액',
      cell: ({ row }) =>
        row.getValue('payment_amount')
          ? formatWon(row.getValue('payment_amount'))
          : '-',
      sortingFn: (rowA, rowB) => {
        const priceA = rowA.getValue('payment_amount') as number
        const priceB = rowB.getValue('payment_amount') as number

        // 값이 없는 경우를 맨 하단으로
        if (!priceA && !priceB) return 0
        if (!priceA) return 1
        if (!priceB) return -1

        // 금액 비교
        return priceA - priceB
      },
      enableSorting: true,
    },
    // 상품수량
    {
      accessorKey: 'documents',
      header: '상품수량',
      cell: ({ row }) => {
        const documents = row.getValue('documents') as
          | { total_count: number; documents: Document[] }
          | undefined
        const orderId = row.original.order_id

        return <DocumentCountCell documents={documents} orderId={orderId} />
      },
      sortingFn: (rowA, rowB) => {
        const documentsA = rowA.getValue('documents') as
          | { total_count: number }
          | undefined
        const documentsB = rowB.getValue('documents') as
          | { total_count: number }
          | undefined

        const countA = documentsA?.total_count
        const countB = documentsB?.total_count

        // 값이 없는 경우를 맨 하단으로
        if (countA === undefined && countB === undefined) return 0
        if (countA === undefined) return 1
        if (countB === undefined) return -1

        // 수량 비교
        return (countA || 0) - (countB || 0)
      },
      enableSorting: true,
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
        const hasRecoveryOption = row.original.has_recovery_option

        // SCAN_COMPLETED 상태에서 복원 상품 유무에 따라 다른 텍스트 표시
        if (status === 'SCAN_COMPLETED') {
          const statusText = hasRecoveryOption
            ? '스캔완료 (복원상품있음)'
            : '스캔완료 (복원상품없음)'
          return <span className="rounded px-2 py-1">{statusText}</span>
        }

        // ALL_COMPLETED 상태에서 복원 상품 유무에 따라 다른 텍스트 표시
        if (status === 'ALL_COMPLETED') {
          const statusText = hasRecoveryOption
            ? '택배 작업완료'
            : '파일 작업완료'
          return <span className="rounded px-2 py-1">{statusText}</span>
        }

        const statusText = orderStatusMap[status] || status
        return <span className="rounded px-2 py-1">{statusText}</span>
      },
    },
    // 관리(버튼/태그)
    {
      accessorKey: 'manage',
      header: '관리',
      cell: ({ row }) => {
        const status = row.getValue('order_status') as string
        const orderId = row.original.order_id

        // 도착확인 버튼 (주문완료 → 업체도착)
        if (status === 'APPLY_COMPLETED') {
          return (
            <button
              onClick={() => {
                openModal(
                  <AdminAltModal
                    title="도착 확인 요청"
                    image="/images/arrive-image.png"
                    description="업체 도착"
                    handleChangeOrderStatus={() => {
                      handlePostCompanyArrived(orderId)
                      closeModal()
                    }}
                    closeModal={closeModal}
                  />
                )
              }}
              className="rounded bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-700 transition-colors hover:bg-yellow-200"
            >
              도착 확인
            </button>
          )
        }

        // 견적확인 버튼 (업체도착)
        if (status === 'COMPANY_ARRIVED') {
          return (
            <button
              onClick={() =>
                router.push(
                  `/orders/list/${orderId}?orderNumber=${row.original.order_number}&status=${status}`
                )
              }
              className="rounded bg-green-100 px-3 py-1 text-sm font-medium text-green-700 transition-colors hover:bg-green-200"
            >
              견적 확인
            </button>
          )
        }

        // 결제대기 상태 (버튼 없음, 고객 결제 완료 시 자동 변경)
        if (status === 'PAYMENT_WAITING') {
          return <span className="text-gray-400">-</span>
        }

        // 결제완료 상태 (버튼 없음, PDF 업로드로 자동 변경)
        if (status === 'PAYMENT_COMPLETED') {
          return <span className="text-gray-400">-</span>
        }

        // 스캔작업 상태 (PDF 업로드 버튼)
        if (status === 'SCAN_IN_PROGRESS') {
          return (
            <button
              onClick={() =>
                router.push(
                  `/orders/list/${orderId}?orderNumber=${row.original.order_number}&status=${status}`
                )
              }
              className="rounded bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-200"
            >
              PDF 업로드
            </button>
          )
        }

        // 메일전송 버튼 (스캔완료)
        if (status === 'SCAN_COMPLETED') {
          // 복원 상품 유무 확인
          const hasRecoveryOption = row.original.has_recovery_option

          return (
            <button
              onClick={() => {
                openModal(
                  <AdminAltModal
                    title="메일전송"
                    image="/images/email-image.png"
                    description={
                      <>
                        고객에게 PDF 파일이
                        <br />
                        담긴 메일을 전송합니다.
                        {hasRecoveryOption ? (
                          <>
                            <br />
                            복원 상품이 있어 복원 작업 단계로 진행됩니다.
                          </>
                        ) : (
                          <>
                            <br />
                            복원 상품이 없어 작업완료로 진행됩니다.
                          </>
                        )}
                      </>
                    }
                    handleChangeOrderStatus={() => {
                      handleSendPDF(orderId)
                      closeModal()
                    }}
                    closeModal={closeModal}
                  />
                )
              }}
              className="rounded bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-200"
            >
              메일 전송
            </button>
          )
        }

        // 복원완료 버튼 (복원작업 → 택배대기)
        if (status === 'RECOVERY_IN_PROGRESS') {
          return (
            <button
              onClick={() => {
                openModal(
                  <AdminAltModal
                    title="복원 완료"
                    image="/images/delivery-image.png"
                    description="택배 대기"
                    handleChangeOrderStatus={() => {
                      handlePostRecoveryCompleted(orderId)
                      closeModal()
                    }}
                    closeModal={closeModal}
                  />
                )
              }}
              className="rounded bg-purple-100 px-3 py-1 text-sm font-medium text-purple-700 transition-colors hover:bg-purple-200"
            >
              복원 완료
            </button>
          )
        }

        // 운송장등록 버튼 (택배대기)
        if (status === 'POST_WAITING') {
          return (
            <button
              onClick={() =>
                router.push(
                  `/orders/list/${orderId}?orderNumber=${row.original.order_number}&status=${status}`
                )
              }
              className="rounded bg-purple-100 px-3 py-1 text-sm font-medium text-purple-700 transition-colors hover:bg-purple-200"
            >
              운송장 등록
            </button>
          )
        }

        // 작업완료 상태 (메일 재전송 버튼)
        if (status === 'ALL_COMPLETED') {
          return (
            <button
              onClick={() => {
                openModal(
                  <AdminAltModal
                    title="메일 재전송"
                    image="/images/email-image.png"
                    description={
                      <>
                        고객에게 PDF 파일이
                        <br />
                        담긴 메일을 재전송합니다.
                      </>
                    }
                    handleChangeOrderStatus={() => {
                      handleSendPDF(orderId)
                      closeModal()
                    }}
                    closeModal={closeModal}
                  />
                )
              }}
              className="rounded bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-200"
            >
              메일 재전송
            </button>
          )
        }

        // 주문취소 상태 (버튼 없음)
        if (status === 'CANCEL') {
          return <span className="text-gray-400">-</span>
        }

        return <span className="text-gray-400">-</span>
      },
    },
    // PDF 발송일
    {
      accessorKey: 'pdf_send_date',
      header: 'PDF 발송일',
      cell: ({ row }) => row.getValue('pdf_send_date') ?? '-',
      sortingFn: (rowA, rowB) => {
        const dateA = rowA.getValue('pdf_send_date') as string
        const dateB = rowB.getValue('pdf_send_date') as string

        // 값이 없는 경우를 맨 하단으로
        if (!dateA && !dateB) return 0
        if (!dateA) return 1
        if (!dateB) return -1

        // 날짜 비교
        return new Date(dateA).getTime() - new Date(dateB).getTime()
      },
      enableSorting: true,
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
      cell: ({ row }) => (row.getValue('has_recovery_option') ? 'O' : 'X'),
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

        return (
          <MemoCell
            memo={memo}
            isAsInProgress={isAsInProgress}
            orderId={orderId}
            openModal={openModal}
            closeModal={closeModal}
            updateOrderMemoMutation={updateOrderMemoMutation}
          />
        )
      },
    }
  )

  return columns
}
