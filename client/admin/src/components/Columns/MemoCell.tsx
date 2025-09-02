import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRef, useState } from 'react'

import { postOrderMemo } from '@/api/orders/apis'
import MemoEditModal from '@/app/_components/UserDetailModal'
// 사용하지 않는 import 제거

interface MemoCellProps {
  memo: string | undefined
  isAsInProgress: boolean
  orderId: string
  openModal: (modal: React.ReactNode) => void
  closeModal: () => void
}

export const MemoCell = ({
  memo,
  isAsInProgress,
  orderId,
  openModal,
  closeModal,
}: MemoCellProps) => {
  const queryClient = useQueryClient()
  const [showPreview, setShowPreview] = useState(false)
  const [previewPos, setPreviewPos] = useState({ x: 0, y: 0 })
  const ref = useRef<HTMLDivElement>(null)

  // 주문 메모 저장 mutation (낙관적 업데이트 적용)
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
    onMutate: async ({ orderId, content, isAsInProgress }) => {
      // 이전 데이터 백업 (롤백용)
      const previousOrders = queryClient.getQueryData(['orders', 'list'])
      const previousBriefs = queryClient.getQueryData(['orderBriefs'])

      // 낙관적 업데이트: UI를 즉시 업데이트
      queryClient.setQueryData(['orders', 'list'], (old: unknown) => {
        if (!old || typeof old !== 'object' || !old || !('data' in old))
          return old

        const oldData = old as {
          data: {
            orders: Array<{
              order_id: string
              memo?: string
              is_as_in_progress?: boolean
            }>
          }
        }
        if (!oldData.data?.orders) return old

        return {
          ...old,
          data: {
            ...oldData.data,
            orders: oldData.data.orders.map((order) =>
              order.order_id === orderId
                ? { ...order, memo: content, is_as_in_progress: isAsInProgress }
                : order
            ),
          },
        }
      })

      // 홈 화면 통계도 낙관적 업데이트
      queryClient.setQueryData(['orderBriefs'], (old: unknown) => {
        if (!old || typeof old !== 'object' || !old || !('data' in old))
          return old

        const oldData = old as { data: { as_count: number } }
        if (!oldData.data) return old

        return {
          ...old,
          data: {
            ...oldData.data,
            as_count: oldData.data.as_count + (isAsInProgress ? 1 : -1),
          },
        }
      })

      // 롤백용 컨텍스트 반환
      return { previousOrders, previousBriefs }
    },
    onSuccess: () => {
      // 윈도우 호환성을 위해 모든 관련 쿼리 무효화
      queryClient.invalidateQueries({ queryKey: ['orders'] })
      queryClient.invalidateQueries({ queryKey: ['orderBriefs'] })
      queryClient.invalidateQueries({ queryKey: ['customers'] })
      queryClient.invalidateQueries({ queryKey: ['statistics'] })
    },
    onError: (error, variables, context) => {
      console.error('Error updating order memo:', error)

      // 실패 시 이전 데이터로 롤백
      if (context?.previousOrders) {
        queryClient.setQueryData(['orders', 'list'], context.previousOrders)
      }
      if (context?.previousBriefs) {
        queryClient.setQueryData(['orderBriefs'], context.previousBriefs)
      }
    },
  })

  const handleMouseEnter = () => {
    if (ref.current && memo) {
      const rect = ref.current.getBoundingClientRect()
      setPreviewPos({
        x: rect.left,
        y: rect.bottom + 5,
      })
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
          // 메모가 없으면 "-"로 처리 (API 요구사항)
          updateOrderMemoMutation.mutate({
            orderId,
            content: content || '-', // "-"로 처리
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
