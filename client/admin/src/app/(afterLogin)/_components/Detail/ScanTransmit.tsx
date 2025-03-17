'use client'
import { sendPDF } from '@/api'
import { getOrderDeliverOverviews } from '@/api/order'
import { Button } from '@tookscan/components'
import { useParams } from 'next/navigation'
import { orderScanBriefs } from '@/api/order'
import { useEffect, useState } from 'react'

export const ScanTransmit = () => {
  const params = useParams()
  const orderId = String(params.orderId)

  // API 데이터를 저장할 state
  const [count, setCount] = useState<number>(0)
  const [email, setEmail] = useState<string>('')
  const [status, setStatus] = useState<string>('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const id = orderId
        const res = await orderScanBriefs(id)
        setCount(res.data.files_count)
        setEmail(res.data.email)
        setStatus(res.data.status)
        console.log('res:', res)
      } catch (error) {
        console.error('사용자 정보 조회 실패:', error)
        alert('사용자 조회 실패')
      }
    }
    fetchData()
  }, [orderId])

  const displayStatus = () => {
    if (status === 'COMPLETED') return '스캔완료'
    if (status === 'IN_PROGRESS') return '스캔중'
  }

  const handleFileTransfer = async () => {
    try {
      const res = await getOrderDeliverOverviews(orderId)
      if (res.data && res.data.delivery_info && res.data.delivery_info.id) {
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
              <span className="ml-auto font-semibold">{count}개</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">📄</span>
              <span className="text-gray-600">작업상태</span>
              <span className="ml-auto font-semibold">{displayStatus()}</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">📧</span>
              <span className="text-gray-600">메일</span>
              <span className="ml-auto font-semibold">{email}</span>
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
