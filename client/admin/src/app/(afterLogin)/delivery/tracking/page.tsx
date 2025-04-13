'use client'

import type { PageInfo } from '@/api/delivery'
import { getTrackingOverview } from '@/api/delivery'
import { Pagination, SearchBar } from '@/components'
import type { SearchOption } from '@/components/SearchBar'
import { WaybillTable } from '@/components/Table/DeliverManagementTanle/WaybillTable'
import { useQuery } from '@tanstack/react-query'
import { Button } from '@tookscan/components'
import type { OrderStatus } from '@tookscan/types'
import { useState } from 'react'

interface TrackingOverviewData {
  orders: {
    orderId: string
    orderNumber: string
    name: string
    phone: string
    status: OrderStatus
    totalCharge: number
    address: string
    delivery_id: number
  }[]
  pageInfo: PageInfo
}

interface SelectedData {
  orders: (TrackingOverviewData['orders'][number] & { waybill: number })[]
  totalPages: number
}

const searchOptions: SearchOption[] = [
  { label: '주문번호', value: 'order-number' },
  { label: '이름', value: 'name' },
  { label: '전화번호', value: 'phone-number' },
  { label: '주소', value: 'address' },
]

export interface SearchParams {
  searchType: string
  startDate: string
  endDate: string
  searchQuery: string
}

const trackingPage = () => {
  const [size, setSize] = useState<number>(10)
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [searchParams, setSearchParams] = useState<SearchParams>({
    searchType: 'order-number',
    startDate: '',
    endDate: '',
    searchQuery: '',
  })

  const { data, isLoading, error } = useQuery<
    TrackingOverviewData,
    Error,
    SelectedData
  >({
    queryKey: ['orders', currentPage, size, searchParams],
    queryFn: () =>
      getTrackingOverview(
        searchParams.searchType,
        searchParams.searchQuery,
        searchParams.startDate,
        searchParams.endDate,
        currentPage,
        size,
      ),
    select: (result: TrackingOverviewData): SelectedData => ({
      orders: result.orders.map((order) => ({ ...order, waybill: 0 })),
      totalPages: result.pageInfo.total_page,
    }),
  })

  if (isLoading) return <div>로딩 중...</div>
  if (error) return <div>에러 발생</div>

  const orders = data?.orders || []
  const totalPages = data?.totalPages || 1

  return (
    <div className="flex flex-col gap-4">
      <SearchBar
        searchParams={searchParams}
        searchOptions={searchOptions}
        onSearch={(params: SearchParams) => {
          setSearchParams(params)
          setCurrentPage(1)
        }}
      />
      <div className="flex flex-row gap-4">
        <div className="flex w-full flex-col gap-4 rounded-md bg-white p-6">
          <div className="mb-4 ml-auto flex items-center gap-2">
            <select
              className="border p-1"
              value={size}
              onChange={(e) => {
                setSize(Number(e.target.value))
                setCurrentPage(1)
              }}
            >
              <option value={10}>10개씩 보기</option>
              <option value={20}>20개씩 보기</option>
              <option value={30}>30개씩 보기</option>
            </select>
            <Button variant="primary" size="sm">
              운송장 일괄 등록
            </Button>
          </div>
          <WaybillTable data={orders} />
          <div className="mt-4 flex justify-center">
            <Pagination
              totalPages={totalPages}
              currentPage={currentPage}
              onPageChange={(page: number) => setCurrentPage(page)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default trackingPage
