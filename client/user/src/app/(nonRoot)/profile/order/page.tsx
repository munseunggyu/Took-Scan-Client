'use client'

import type { GetOrderListParams } from '@/api/order'
import { useGetOrderList } from '@/api/order/queries'
import type { Order } from '@/types'
import { Icon, Skeleton } from '@tookscan/components'
import { useEffect, useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { OrderListHeader } from './_components'
import { OrderCard } from './_components/OrderCard'
import { useOrderListFilter } from './_hooks/useOrderListFilter'

const OrderHistory = () => {
  const [searchParams, setSearchParams] = useState<GetOrderListParams>({
    size: 5,
    sort: 'createdAt' as const,
    orderStatus: 'all' as const,
    searchDuration: 'all',
  })
  const {
    data,
    orderList,
    isLoading,
    fetchNextPage,
    isMoreContent,
    isFetchingNextPage,
    statusCount,
  } = useGetOrderList({ searchParams })

  const { openOrderDateFilter, openOrderStatusFilter, dateLabel, statusLabel } =
    useOrderListFilter({
      searchParams,
      setSearchParams,
    })

  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  useEffect(() => {
    if (inView && isMoreContent && !isLoading) {
      fetchNextPage()
    }
  }, [inView, isMoreContent, isLoading, fetchNextPage])

  const orders = orderList || []
  const skeletonArr = new Array(10).fill(1)

  return (
    <div className="">
      <OrderListHeader statusCount={statusCount} />
      <div className="bg-blue-secondary px-6 py-4 lg:p-10">
        <div className="text-text-alternative mb-8 flex justify-between">
          <button
            className="body2 flex items-center gap-1"
            onClick={openOrderDateFilter}
          >
            {dateLabel}
            <Icon
              id="chevron-up"
              className="rotate-180"
              width={16}
              height={16}
            />
          </button>
          <button
            onClick={openOrderStatusFilter}
            className="body2 flex items-center gap-1"
          >
            {statusLabel}
            <Icon
              id="chevron-up"
              className="rotate-180"
              width={16}
              height={16}
            />
          </button>
        </div>

        <div className="w-full">
          {orders.length === 0 && !isLoading && (
            <div className="flex w-full flex-row items-center gap-3 rounded-3xl bg-white p-[24px] shadow md:p-[32px]">
              <Icon id="clipboard-list" width={24} height={24} />
              주문 내역이 없습니다.
            </div>
          )}
          <ul className="list-none space-y-2 p-0">
            {orders?.map((order: Order, idx) => (
              <li key={order.id}>
                {idx === 0 ? (
                  <div className="btn1 text-text-normal mb-2">
                    {order.order_date.split(' ')[0]}
                  </div>
                ) : orders[idx - 1].order_date.split(' ')[0] ===
                  order.order_date.split(' ')[0] ? null : (
                  <div className="btn1 text-text-normal mb-2 mt-8">
                    {order.order_date.split(' ')[0]}
                  </div>
                )}
                <OrderCard
                  data={order}
                  customerKey={data.pages[0].data.customer_key}
                />
              </li>
            ))}
            {(isLoading || isFetchingNextPage) &&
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
    </div>
  )
}

export default OrderHistory
