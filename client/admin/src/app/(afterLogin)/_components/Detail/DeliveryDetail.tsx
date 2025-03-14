'use client'
import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { getOrderDeliverOverviews } from '@/api/order'
import type { OrderDeliveryRes } from '@/types/api'
import { useOrderStore } from '@/stores/OrderStore'  // 스토어 임포트

export const DeliveryDetail = () => {
  const params = useParams()
  const orderId = String(params.orderId)

  const [deliveryData, setDeliveryData] = useState<OrderDeliveryRes | null>(null)
  const [loading, setLoading] = useState(true)
  
 
  const { setEmail } = useOrderStore()

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (orderId) {
          const res = await getOrderDeliverOverviews(orderId)
          setDeliveryData(res)
     
          if (res.data.delivery_info.email) {
            setEmail(res.data.delivery_info.email)
          }
        }
      } catch (error) {
        console.error('Error fetching delivery data:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [orderId, setEmail])

  if (loading) return <p>로딩 중...</p>
  if (!deliveryData) return <p>배송 정보를 불러오지 못했습니다.</p>

  const { user_info, delivery_info } = deliveryData.data

  return (
    <div className="flex flex-col gap-4">
    
      <div className="rounded-lg bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">구매자 정보</h3>
          <button className="flex items-center text-blue-600">수정하기</button>
        </div>
        <div className="space-y-2">
          <div className="flex items-center">
            <span className="mr-2">📘</span>
            <span className="text-gray-600">이름</span>
            <span className="ml-auto font-semibold">
              {user_info ? user_info.name : '비회원'}
            </span>
          </div>
          <div className="flex items-center">
            <span className="mr-2">➕</span>
            <span className="text-gray-600">연락처</span>
            <span className="ml-auto font-semibold">
              {user_info ? user_info.phone_number : '-'}
            </span>
          </div>
          <div className="flex items-center">
            <span className="mr-2">📧</span>
            <span className="text-gray-600">메일주소</span>
            <span className="ml-auto font-semibold">
              {user_info ? user_info.email : '-'}
            </span>
          </div>
        </div>
      </div>

     
      <div className="rounded-lg bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">배송지 정보</h3>
          <button className="flex items-center text-blue-600">수정하기</button>
        </div>
        <div className="space-y-2">
          <div className="flex items-center">
            <span className="mr-2">📘</span>
            <span className="text-gray-600">수령자명</span>
            <span className="ml-auto font-semibold">
              {delivery_info.receiver_name}
            </span>
          </div>
          <div className="flex items-center">
            <span className="mr-2">➕</span>
            <span className="text-gray-600">연락처</span>
            <span className="ml-auto font-semibold">
              {delivery_info.phone_number}
            </span>
          </div>
          <div className="flex items-center">
            <span className="mr-2">📍</span>
            <span className="text-gray-600">주소</span>
            <span className="ml-auto font-semibold">
              {`${delivery_info.address.address_name}, ${delivery_info.address.region_1depth_name} ${delivery_info.address.region_2depth_name} ${delivery_info.address.region_3depth_name} ${delivery_info.address.region_4depth_name || ''} ${delivery_info.address.address_detail}`}
            </span>
          </div>
          <div className="flex items-center">
            <span className="mr-2">📦</span>
            <span className="text-gray-600">배송 요청사항</span>
            <span className="ml-auto font-semibold">
              {delivery_info.request || '-'}
            </span>
          </div>
          <div className="flex items-center">
            <span className="mr-2">🚚</span>
            <span className="text-gray-600">운송장 입력</span>
            <span className="ml-auto font-semibold">
              {delivery_info.tracking_number || '-'}
            </span>
          </div>
          <div className="flex items-center">
            <span className="mr-2">📧</span>
            <span className="text-gray-600">받는 이메일</span>
            <span className="ml-auto font-semibold">{delivery_info.email}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
