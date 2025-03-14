'use client'
import { getOrderDeliverOverviews, patchDeliveryInfo } from '@/api'
import { useOrderStore } from '@/stores/OrderStore' // 스토어 임포트
import type { OrderDeliveryRes } from '@/types/api'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'

export const DeliveryDetail = () => {
  const params = useParams()
  const orderId = String(params.orderId)

  const [deliveryData, setDeliveryData] = useState<OrderDeliveryRes | null>(
    null
  )
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)

  const [buyerName, setBuyerName] = useState('')
  const [buyerPhone, setBuyerPhone] = useState('')
  const [buyerEmail, setBuyerEmail] = useState('')

  const [receiverName, setReceiverName] = useState('')
  const [deliveryPhone, setDeliveryPhone] = useState('')

  const [addressName, setAddressName] = useState('')
  const [addressDetail, setAddressDetail] = useState('')

  const [requestText, setRequestText] = useState('')
  const [trackingNumber, setTrackingNumber] = useState('')
  const [deliveryEmail, setDeliveryEmail] = useState('')
  const { setEmail } = useOrderStore()

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (orderId) {
          const res = await getOrderDeliverOverviews(orderId)
          setDeliveryData(res)
          if (res.data) {
            const { user_info, delivery_info } = res.data

            setBuyerName(user_info ? user_info.name : '')
            setBuyerPhone(user_info ? user_info.phone_number : '')
            setBuyerEmail(user_info ? user_info.email : '')

            setReceiverName(delivery_info.receiver_name)
            setDeliveryPhone(delivery_info.phone_number)
            setAddressName(delivery_info.address.address_name)
            setAddressDetail(delivery_info.address.address_detail)

            setRequestText(delivery_info.request || '')
            setTrackingNumber(delivery_info.tracking_number || '')
            setDeliveryEmail(delivery_info.email)
            if (delivery_info.email) {
              setEmail(delivery_info.email)
            }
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

  const handleToggleDeliveryEdit = async () => {
    if (isEditing) {
      try {
        if (!deliveryData || !deliveryData.data.delivery_info.id) {
          console.error('수정할 배송 정보의 id가 존재하지 않습니다.')
          return
        }
        const deliveryId = String(deliveryData.data.delivery_info.id)
        const payload = {
          receiver_name: receiverName,
          phone_number: deliveryPhone,
          address: {
            address_name: addressName,
            region_1depth_name: '',
            region_2depth_name: '',
            region_3depth_name: '',
            region_4depth_name: '',
            address_detail: addressDetail,
            longitude: 0,
            latitude: 0,
          },
          request: requestText || undefined,
          tracking_number: trackingNumber || undefined,
          email: deliveryEmail,
        }
        await patchDeliveryInfo(deliveryId, payload)

        setIsEditing(false)
      } catch (error) {
        console.error('배송 정보 업데이트 중 오류 발생:', error)
      }
    } else {
      setIsEditing(true)
    }
  }

  if (loading) return <p>로딩 중...</p>
  if (!deliveryData) return <p>배송 정보를 불러오지 못했습니다.</p>

  const { delivery_info } = deliveryData.data

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-lg bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">구매자 정보</h3>
          <button
            className="flex items-center text-blue-600"
            onClick={handleToggleDeliveryEdit}
          >
            {isEditing ? '수정완료' : '수정하기'}
          </button>
        </div>
        <div className="space-y-2">
          <div className="flex items-center">
            <span className="mr-2">📘</span>
            <span className="text-gray-600">이름</span>
            {isEditing ? (
              <input
                type="text"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                className="ml-auto border p-1"
              />
            ) : (
              <span className="ml-auto font-semibold">
                {buyerName || '비회원'}
              </span>
            )}
          </div>
          <div className="flex items-center">
            <span className="mr-2">➕</span>
            <span className="text-gray-600">연락처</span>
            {isEditing ? (
              <input
                type="text"
                value={buyerPhone}
                onChange={(e) => setBuyerPhone(e.target.value)}
                className="ml-auto border p-1"
              />
            ) : (
              <span className="ml-auto font-semibold">{buyerPhone || '-'}</span>
            )}
          </div>
          <div className="flex items-center">
            <span className="mr-2">📧</span>
            <span className="text-gray-600">메일주소</span>
            {isEditing ? (
              <input
                type="email"
                value={buyerEmail}
                onChange={(e) => setBuyerEmail(e.target.value)}
                className="ml-auto border p-1"
              />
            ) : (
              <span className="ml-auto font-semibold">{buyerEmail || '-'}</span>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">배송지 정보</h3>
          <button
            className="flex items-center text-blue-600"
            onClick={handleToggleDeliveryEdit}
          >
            {isEditing ? '수정완료' : '수정하기'}
          </button>
        </div>
        <div className="space-y-2">
          <div className="flex items-center">
            <span className="mr-2">📘</span>
            <span className="text-gray-600">수령자명</span>
            {isEditing ? (
              <input
                type="text"
                value={receiverName}
                onChange={(e) => setReceiverName(e.target.value)}
                className="ml-auto border p-1"
              />
            ) : (
              <span className="ml-auto font-semibold">{receiverName}</span>
            )}
          </div>
          <div className="flex items-center">
            <span className="mr-2">➕</span>
            <span className="text-gray-600">연락처</span>
            {isEditing ? (
              <input
                type="text"
                value={deliveryPhone}
                onChange={(e) => setDeliveryPhone(e.target.value)}
                className="ml-auto border p-1"
              />
            ) : (
              <span className="ml-auto font-semibold">{deliveryPhone}</span>
            )}
          </div>
          <div className="flex items-center">
            <span className="mr-2">📍</span>
            <span className="text-gray-600">주소</span>
            {isEditing ? (
              <div className="ml-auto flex flex-col gap-1">
                <input
                  type="text"
                  placeholder="주소명"
                  value={addressName}
                  onChange={(e) => setAddressName(e.target.value)}
                  className="border p-1"
                />
                <input
                  type="text"
                  placeholder="상세주소"
                  value={addressDetail}
                  onChange={(e) => setAddressDetail(e.target.value)}
                  className="border p-1"
                />
              </div>
            ) : (
              <span className="ml-auto font-semibold">
                {`${addressName}, ${delivery_info.address.region_1depth_name} ${delivery_info.address.region_2depth_name} ${delivery_info.address.region_3depth_name} ${delivery_info.address.region_4depth_name || ''}, ${addressDetail}`}
              </span>
            )}
          </div>
          <div className="flex items-center">
            <span className="mr-2">📦</span>
            <span className="text-gray-600">배송 요청사항</span>
            {isEditing ? (
              <input
                type="text"
                value={requestText}
                onChange={(e) => setRequestText(e.target.value)}
                className="ml-auto border p-1"
              />
            ) : (
              <span className="ml-auto font-semibold">
                {requestText || '-'}
              </span>
            )}
          </div>
          <div className="flex items-center">
            <span className="mr-2">🚚</span>
            <span className="text-gray-600">운송장 입력</span>
            {isEditing ? (
              <input
                type="text"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                className="ml-auto border p-1"
              />
            ) : (
              <span className="ml-auto font-semibold">
                {trackingNumber || '-'}
              </span>
            )}
          </div>
          <div className="flex items-center">
            <span className="mr-2">📧</span>
            <span className="text-gray-600">받는 이메일</span>
            {isEditing ? (
              <input
                type="email"
                value={deliveryEmail}
                onChange={(e) => setDeliveryEmail(e.target.value)}
                className="ml-auto border p-1"
              />
            ) : (
              <span className="ml-auto font-semibold">{deliveryEmail}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
