'use client'

import type { Order } from '@/types'
import { Icon, Skeleton } from '@tookscan/components'
import { useEffect, useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { OrderCard } from './_components/OrderCard'
import { useInfiniteGetOrderList } from './_hooks/useInfiniteGetOrderList'

const OrderHistory = () => {
  const [sortOption, setSortOption] = useState<'desc' | 'asc'>('desc')
  const {
    orderList,
    isLoading,
    showMoreContent,
    isMoreContent,
    isMoreBtnClick,
  } = useInfiniteGetOrderList()

  // Intersection Observer 설정
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  // inView가 true이고 더 불러올 콘텐츠가 있을 때 다음 콘텐츠 로드
  useEffect(() => {
    if (inView && isMoreContent && !isLoading) {
      showMoreContent()
    }
  }, [inView, isMoreContent, isLoading, showMoreContent])

  const orders = orderList || []
  const skeletonArr = new Array(10).fill(1)

  return (
    <div className="mx-auto w-full px-4">
      {/* 정렬 드롭다운 */}
      <div className="mb-4 flex justify-end">
        <select
          className="text-blue-primary bg-transparent px-4 text-sm focus:border-blue-400 focus:outline-none"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value as 'desc' | 'asc')}
        >
          <option className="bg-white text-black" value="desc">
            최신순
          </option>
          <option className="bg-white text-black" value="asc">
            오래된순
          </option>
        </select>
      </div>

      {/* 주문 카드들 */}
      <div className="w-full">
        {orders.length === 0 && !isLoading && (
          <div className="flex w-full flex-row items-center gap-3 rounded-3xl bg-white p-[24px] shadow md:p-[32px]">
            <Icon id="clipboard-list" width={24} height={24} />
            주문 내역이 없습니다.
          </div>
        )}
        <ul className="list-none space-y-2">
          {orders?.map((order: Order, idx) => (
            <li key={order.id}>
              {idx === 0 ? (
                <div className="btn1 text-text-alternative mb-2">
                  {order.order_date.split(' ')[0]}
                </div>
              ) : orders[idx - 1].order_date.split(' ')[0] ===
                order.order_date.split(' ')[0] ? null : (
                <div className="btn1 text-text-alternative mb-2 mt-4">
                  {order.order_date.split(' ')[0]}
                </div>
              )}
              <OrderCard data={order} />
            </li>
          ))}
          {(isLoading || isMoreBtnClick) &&
            skeletonArr.map((_, index) => (
              <li key={index}>
                <Skeleton className="h-[235px] w-full" />
              </li>
            ))}
        </ul>

        {/* Intersection Observer 타겟 요소 */}
        {isMoreContent && <div ref={ref} className="h-4 w-full" />}
      </div>
    </div>
  )
}

export default OrderHistory
