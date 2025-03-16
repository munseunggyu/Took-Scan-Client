'use client'
import { sendPDF } from '@/api'
import { getOrderDeliverOverviews } from '@/api/order'
import { Button } from '@tookscan/components'
import { useParams } from 'next/navigation'
import { useOrderStore } from '../../../../stores/OrderStore'

export const ScanTransmit = () => {
  const { orderCount, email, scanStatuses } = useOrderStore()
  const params = useParams()
  const orderId = String(params.orderId)

  const allCompleted =
    scanStatuses.length > 0 &&
    scanStatuses.every((status) => status === 'COMPLETED')

  const handleFileTransfer = async () => {
    try {
      const res = await getOrderDeliverOverviews(orderId)
      if (res.data && res.data.delivery_info && res.data.delivery_info.id) {
        // const deliveryId = res.data.delivery_info.id
        await sendPDF(orderId)
        alert('파일 전송 성공')
      } else {
        alert('배송 정보의 id를 찾을 수 없습니다.')
      }
    } catch (error) {
      console.error('파일 전송 중 오류 발생:', error)
      alert('파일 전송 실패')
    }
  }

  return (
    <div className="p-6">
      <div className="rounded-lg bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold">스캔본 전송</h3>
        <div className="relative overflow-hidden rounded-lg border border-gray-200 bg-white p-4">
          <div className="pointer-events-none absolute inset-0 bg-[url('/grid-pattern.png')] opacity-20"></div>
          <div className="relative z-10 space-y-2">
            <div className="flex items-center">
              <span className="mr-2">➕</span>
              <span className="text-gray-600">파일개수</span>
              <span className="ml-auto font-semibold">{orderCount}개</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">📄</span>
              <span className="text-gray-600">작업상태</span>
              <span className="ml-auto font-semibold">
                {allCompleted ? '스캔완료' : '-'}
              </span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">📧</span>
              <span className="text-gray-600">메일</span>
              <span className="ml-auto font-semibold">{email || '-'}</span>
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-center">
          <Button size="sm" onClick={handleFileTransfer}>
            파일전송
          </Button>
        </div>
      </div>
    </div>
  )
}
