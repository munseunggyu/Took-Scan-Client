import { postChangeOrderStatus } from '@/api'
import recovery_box from '@/assets/images/recovery_box.svg'
import type { RestoreSummaryRes } from '@/types/api'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Button, Confirm } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import Image from 'next/image'
export const useRecovery = (handleClearSelect?: (type: number) => void) => {
  const queryClient = useQueryClient()
  const POST_WAITING = 'RECOVERY_IN_PROGRESS' // 바꿀 것
  const { openModal, closeModal } = useModal()

  const { mutateAsync } = useMutation({
    mutationFn: (ids: number[]) =>
      postChangeOrderStatus({
        order_ids: ids,
        status: POST_WAITING,
      }),
    onSuccess: (oldData) => {
      const order_ids = oldData.order_ids
      const queryCache = queryClient.getQueryCache()
      const queryKeys = queryCache.getAll().map((cache) => cache.queryKey)
      queryKeys.forEach((queryKey) => {
        if (queryKey[0] === 'delivery' && queryKey[1] === 'restoration') {
          queryClient.setQueryData(queryKey, (oldData: RestoreSummaryRes) => {
            if (!oldData) return oldData
            return {
              ...oldData,
              data: {
                ...oldData.data,
                orders: oldData.data.orders.map((order) => ({
                  ...order,
                  status: order_ids.includes(order.order_id)
                    ? 'POST_WAITING'
                    : order.status,
                })),
              },
            }
          })
        }
      })
    },
  })

  const handleRecovery = async (ids: number[]) => {
    await mutateAsync(ids)
    closeModal()
    handleClearSelect?.(2)
  }

  const handleOpenModal = (ids: number[]) => {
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
              onClick={() => {
                handleRecovery(ids)
              }}
            >
              확인
            </Button>
          </div>
        </div>
      </Confirm>
    )
  }

  return {
    handleOpenModal,
  }
}
