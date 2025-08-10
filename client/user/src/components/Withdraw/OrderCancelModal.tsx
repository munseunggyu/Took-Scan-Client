import { Button } from '@tookscan/components'
import Link from 'next/link'
import { useState } from 'react'
import { getOrderList, cancelOrder } from '@/api/order/apis'
import { useToast } from '@tookscan/hooks'
import { Icon } from '@tookscan/components'

export const OrderCancelModal = ({
  onContinue,
  onCancel,
}: {
  onContinue?: () => void
  onCancel?: () => void
}) => {
  const [loading, setLoading] = useState(false)
  const { showToast } = useToast()

  const handleCancelAll = async () => {
    setLoading(true)
    try {
      const { data } = await getOrderList({
        page: 1,
        size: 100,
        sort: 'createdAt',
        orderStatus: 'all', // 모든 상태에서 APPLY_COMPLETED만 필터링
        searchDuration: 'all',
      })
      const orders = data.orders.filter(
        (order) => order.order_status === 'APPLY_COMPLETED'
      )
      await Promise.all(orders.map((order) => cancelOrder(order.id)))
      showToast('주문을 모두 취소했어요.')
      onCancel?.()
    } catch (e) {
      showToast('주문 취소에 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="flex w-full flex-col items-center">
        <div className="w-full bg-white p-8">
          <h1 className="h1 mb-4">
            회원 탈퇴시
            <br />
            모든 주문 정보가 삭제돼요.
          </h1>
          <p className="text-text-normal body2">
            탈퇴하시면 회원님의 모든 정보가 삭제돼요. 기존에 주문했던 주문
            정보와 택배정보를 확인할 수 없어요.
          </p>
          <div className="btn2 text-text-alternative flex flex-row">
            <Link href="/profile/order">내 주문목록 확인하기</Link>
            <Icon id="chevron-right" width={16} height={16} />
          </div>
        </div>
      </div>
      <div className="flex w-full flex-row gap-2 px-6 py-5">
        <Button
          className="w-full"
          size="md"
          variant="secondary"
          onClick={onContinue}
        >
          아니오, 주문 유지할게요
        </Button>
        <Button
          className="w-full"
          size="md"
          variant="primary"
          onClick={handleCancelAll}
          disabled={loading}
        >
          네, 주문 취소할게요
        </Button>
      </div>
    </div>
  )
}
