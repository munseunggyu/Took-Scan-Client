'use client'

import { getDeliveryTracking } from '@/api'
import type { Order } from '@/types'
import { useQuery } from '@tanstack/react-query'
import { Button, CheckButton } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import clsx from 'clsx'
import { Error } from '../Error'

export const DeliveryTracking = ({
  orderData,
  isLogin,
}: {
  orderData: Order
  isLogin: boolean
}) => {
  const deliveryStatus = [
    { key: 'SCAN_COMPLETED', label: '결제완료' },
    { key: 'POST_WAITING', label: '상품준비중' },
    { key: 'POST_PREPARING', label: '배송준비중' },
    { key: 'POST_INPROGRESS', label: '배송중' },
    { key: 'POST_COMPLETED', label: '배송완료' },
  ]

  const { closeModal } = useModal()

  const { data, isLoading } = useQuery({
    queryKey: ['Delivery Tracking', orderData.id],
    queryFn: () => getDeliveryTracking(orderData.id, isLogin),
  })

  if (!data && !isLoading) return <Error title="잘못된 접근입니다." />

  const currentStatus = data?.data.delivery_status

  return (
    <div className="flex flex-col gap-6">
      <div className="mt-4 border-b pb-4 text-gray-500">
        <div className="flex justify-between caption1">
          <span>송장번호</span>
          <span className="caption1">{data?.data.tracking_number}</span>
        </div>
        <div className="mt-2 flex justify-between text-gray-500 caption1">
          <span>택배사</span>
          <span className="caption1">{data?.data.carrier_name}</span>
        </div>
      </div>
      {/* 현재 상태 */}
      <div className="flex items-center justify-between">
        <span className="btn1">배송 상태</span>
      </div>

      {/* 원 사이에 아이콘 넣은거*/}
      <div className="flex w-full items-center justify-between">
        {deliveryStatus.map((status, index) => (
          <div
            key={status.key}
            className={clsx(
              'flex flex-row items-center justify-between',
              index === deliveryStatus.length - 1 ? '' : 'flex-1'
            )}
          >
            <div className="flex flex-col items-center justify-center">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full ${
                  status.key === currentStatus
                    ? 'bg-blue-500'
                    : 'bg-blue-secondary'
                }`}
              />
              <span className="mt-1 whitespace-nowrap text-gray-600 caption2">
                {status.label}
              </span>
            </div>

            {index < deliveryStatus.length - 1 && (
              <span className="flex w-full flex-col items-center text-gray-500">
                &gt;
                <span className="mt-1 whitespace-nowrap text-white caption2">
                  .
                </span>
              </span>
            )}
          </div>
        ))}
      </div>
      {/* 배송 과정 타임라인 */}
      <div className="mt-6 max-h-[20rem] space-y-4 overflow-y-auto pt-4">
        {data?.data.events.map((item, index, array) => {
          const isActive = index === array.length - 1 // 마지막 이벤트인지 확인

          return (
            <div key={index} className="relative flex items-start space-x-4">
              {/* 체크 버튼과 점선 그룹 */}
              <div className="relative flex flex-col items-center">
                {/* 점선 (첫 번째 요소 제외) */}
                {index !== 0 && (
                  <div className="absolute top-[-50px] z-0 h-[4.5rem] w-[1px] border-l-2 border-dashed" />
                )}

                {/* 체크 버튼 (현재 상태일 때 체크됨) */}
                <CheckButton
                  isChecked={isActive}
                  onClick={() => {}}
                  size="sm"
                />
              </div>

              {/* 상태 정보 */}
              <div>
                <p
                  className={`btn2 ${isActive ? 'text-blue-500' : 'text-gray-700'}`}
                >
                  {item.status.name}
                </p>
                <p className="font-bold text-gray-500 caption2">
                  {item.description}
                </p>
                <p className="text-gray-400 caption2">{item.time}</p>
              </div>
            </div>
          )
        })}
      </div>
      {/* 닫기 버튼 */}
      <div className="mt-6 w-full">
        <Button
          variant="primary"
          size="md"
          className="w-full"
          onClick={() => {
            closeModal()
          }}
        >
          닫기
        </Button>
      </div>
    </div>
  )
}

export default DeliveryTracking
