import type { Order } from '@/types'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import {
  estimateOrderPrice,
  getDeliveryTracking,
  getGuestOrderDetails,
  getOrderDetail,
  getOrderList,
} from './apis'
import { orderKeys } from './keys'
import type { EstimateOrderPriceRequest, GetOrderListParams } from './type'

export const useOrderDetail = (orderId: string) => {
  return useQuery({
    queryKey: orderKeys.detail(orderId),
    queryFn: () => getOrderDetail(orderId),
    enabled: !!orderId,
  })
}

export const useEstimatedOrderPrice = (data: EstimateOrderPriceRequest) => {
  return useQuery({
    queryFn: () => estimateOrderPrice(data),
    queryKey: orderKeys.estimate(data),
    enabled: data.documents.length > 0,
    placeholderData: (previousData) => previousData,
  })
}

export const useGetOrderList = ({
  searchParams,
  enabled = true,
}: {
  searchParams: GetOrderListParams
  enabled?: boolean
}) => {
  const {
    data,
    isLoading,
    isFetching,
    isFetchingNextPage,
    isError,
    error,
    fetchNextPage,
  } = useInfiniteQuery({
    queryKey: orderKeys.list(searchParams),
    queryFn: ({ pageParam }) =>
      getOrderList({ ...searchParams, page: pageParam }),
    getNextPageParam: (_, allPages) => {
      return allPages.length + 1
    },
    initialPageParam: 1,
    enabled,
  })

  // 값을 보기 편하도록 1차원 배열로 수정
  const orderList = useMemo(() => {
    return data?.pages.reduce((acc, cur) => {
      if (cur?.data?.orders) {
        return [...acc, ...cur.data.orders]
      }
      return []
    }, [] as Order[])
  }, [data?.pages])

  const pageInfo = data?.pages[0]?.data?.page_info

  const totalCount = pageInfo?.total_item || 0

  const statusCount = data?.pages[0]?.data?.status_count || {
    scan_waiting: 0,
    scan_in_progress: 0,
    scan_completed: 0,
  }

  const isMoreContent = (orderList?.length || 0) < totalCount

  return {
    data,
    orderList,
    isLoading,
    isFetching,
    isFetchingNextPage,
    isError,
    error,
    fetchNextPage,
    statusCount,
    isMoreContent,
  }
}

export const useDeliveryTracking = (orderId: string) => {
  return useQuery({
    queryKey: orderKeys.deliveryTracking(orderId),
    queryFn: () => getDeliveryTracking(orderId),
    enabled: !!orderId,
  })
}

export const useOrderDetailByNumber = (orderNumber: string) => {
  return useQuery({
    queryKey: orderKeys.detailByNumber(orderNumber),
    queryFn: () => getGuestOrderDetails(orderNumber),
    enabled: !!orderNumber,
  })
}
