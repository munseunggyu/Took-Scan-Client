import { getOrderList } from '@/api'
import type { Order } from '@/types'
import { useInfiniteQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'

export const useInfiniteGetOrderList = () => {
  const [isMoreBtnClick, setIsMoreBtnClick] = useState(false)
  const [searchParams, setSearchParams] = useState({
    size: 12,
    sort: 'createdAt' as const,
    direction: 'desc' as const,
  })

  const STALE_TIME = 20000 // 20초 동안 캐시 유지
  const {
    data,
    isLoading,
    fetchNextPage,
    isFetching,
    isError,
    error,
    refetch,
  } = useInfiniteQuery({
    queryKey: ['order', 'list', searchParams.sort, searchParams.direction],
    queryFn: ({ pageParam }) => {
      return getOrderList({
        ...searchParams,
        page: pageParam,
      })
    },
    getNextPageParam: (_, allPages) => {
      return allPages.length + 1
    },
    initialPageParam: 1,
    staleTime: STALE_TIME,
  })

  const showMoreContent = async () => {
    if (isMoreBtnClick) return
    setIsMoreBtnClick(true)
    await fetchNextPage()
    setIsMoreBtnClick(false)
  }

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

  // const totalCount = pageInfo?.total_item || 0
  const totalCount = 10

  const isMoreContent = (orderList?.length || 0) < totalCount

  return {
    data,
    isLoading,
    orderList,
    isMoreContent,
    fetchNextPage,
    isFetching,
    isMoreBtnClick,
    showMoreContent,
    isError,
    error,
    refetch,
    setSearchParams,
    pageInfo,
  }
}
