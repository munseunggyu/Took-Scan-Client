'use client'
import { useGetOrderOverviews } from '@/api/orders/queries'
import { Pagination } from '@/components'
import { DataTable } from '@/components/Table/DataTable'
import { OrderColumns } from '@/components/Columns/OrderColumns'

import type { OrderStatus } from '@tookscan/types'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { orderSearchParams } from '../../_hooks'
import { AdminSearchBar } from '@/components/AdminSearchBar'
import { FilterButton } from '@/components/FilterButton'
import { useForm, FormProvider } from 'react-hook-form'
import SizeDropdown from '@/app/_components/SizeDropdown'
import type { OrderOverView } from '@/types/api'

const IN_PROGRESS_STATUSES = [
  { value: 'APPLY_COMPLETED', label: '주문완료' },
  { value: 'COMPANY_ARRIVED', label: '업체도착' },
  { value: 'PAYMENT_WAITING', label: '결제대기' },
  { value: 'PAYMENT_COMPLETED', label: '결제완료' },
  { value: 'SCAN_IN_PROGRESS', label: '스캔작업' },
  { value: 'SCAN_COMPLETED', label: '스캔완료' },
  { value: 'RECOVERY_IN_PROGRESS', label: '복원작업' },
  { value: 'POST_WAITING', label: '택배대기' },
]

const OrderViewsPage = () => {
  const { searchParams, setSearchParams, reset } = orderSearchParams()
  const [pageInfo, setPageInfo] = useState({
    total_page: 0,
    total_item: 0,
    current_page: 0,
  })
  const { data, isLoading } = useGetOrderOverviews(searchParams)

  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [orderStatusFilter, setOrderStatusFilter] = useState('all')
  const [selectedOrderStatus, setSelectedOrderStatus] = useState('')
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false)
  const methods = useForm()
  const orderStatus = useSearchParams().get('order-status')

  useEffect(() => {
    if (orderStatus) {
      setSearchParams({
        orderStatus: orderStatus as OrderStatus,
      })
    }
  }, [orderStatus])

  const onSearch = (params: {
    searchType: string
    searchQuery: string
    startDate: string | null
    endDate: string | null
  }) => {
    setSearchParams({
      ...searchParams,
      searchType: params.searchType,
      searchQuery: params.searchQuery,
      startDate: params.startDate || undefined,
      endDate: params.endDate || undefined,
    })
  }

  const onReset = () => {
    setSearchParams({
      page: 1,
      size: searchParams.size || 10,
    })
    setOrderStatusFilter('all')
    setSelectedOrderStatus('')
  }

  const restoreData = data?.data

  // 상태별 카운트 계산
  const getStatusCounts = () => {
    if (!restoreData?.orders)
      return { inProgress: 0, completed: 0, inProgressDetail: {} }

    const inProgressStatuses = [
      'APPLY_COMPLETED',
      'COMPANY_ARRIVED',
      'PAYMENT_WAITING',
      'PAYMENT_COMPLETED',
      'SCAN_IN_PROGRESS',
      'SCAN_COMPLETED',
      'RECOVERY_IN_PROGRESS',
      'POST_WAITING',
    ]
    const completedStatuses = ['ALL_COMPLETED']

    const inProgressCount = restoreData.orders.filter((order) =>
      inProgressStatuses.includes(order.order_status)
    ).length

    const completedCount = restoreData.orders.filter((order) =>
      completedStatuses.includes(order.order_status)
    ).length

    // 진행중 상세 카운트
    const inProgressDetail: Record<string, number> = {}
    inProgressStatuses.forEach((status) => {
      inProgressDetail[status] = restoreData.orders.filter(
        (order) => order.order_status === status
      ).length
    })

    return {
      inProgress: inProgressCount,
      completed: completedCount,
      inProgressDetail,
    }
  }

  const { inProgress, completed, inProgressDetail } = getStatusCounts()

  // 진행중 탭 상태
  const [inProgressTab, setInProgressTab] = useState('')

  // 필터링된 주문 목록
  const getFilteredOrders = () => {
    if (!restoreData?.orders) return []

    let filteredOrders = restoreData.orders

    // 상태별 필터링 (기존 로직)
    switch (orderStatusFilter) {
      case 'inProgress':
        filteredOrders = filteredOrders.filter((order) =>
          [
            'APPLY_COMPLETED',
            'COMPANY_ARRIVED',
            'PAYMENT_WAITING',
            'PAYMENT_COMPLETED',
            'SCAN_IN_PROGRESS',
            'SCAN_COMPLETED',
            'RECOVERY_IN_PROGRESS',
            'POST_WAITING',
          ].includes(order.order_status)
        )
        // 진행중 탭이 선택된 경우 해당 상태만 필터링
        if (inProgressTab) {
          filteredOrders = filteredOrders.filter(
            (order) => order.order_status === inProgressTab
          )
        }
        break
      case 'completed':
        filteredOrders = filteredOrders.filter((order) =>
          ['ALL_COMPLETED'].includes(order.order_status)
        )
        break
      default:
        // 전체는 필터링하지 않음
        break
    }

    // 주문 상태 필터링 (드롭다운 필터)
    if (isFilterOpen && selectedOrderStatus) {
      filteredOrders = filteredOrders.filter(
        (order) => order.order_status === selectedOrderStatus
      )
    }

    // 검색어 필터링
    if (searchParams.searchQuery && searchParams.searchType) {
      const query = searchParams.searchQuery.toLowerCase()
      switch (searchParams.searchType) {
        case 'orderNumber':
          filteredOrders = filteredOrders.filter((order) =>
            order.order_number.toLowerCase().includes(query)
          )
          break
        case 'customerName':
          filteredOrders = filteredOrders.filter((order) =>
            order.name.toLowerCase().includes(query)
          )
          break
        case 'all':
          filteredOrders = filteredOrders.filter(
            (order) =>
              order.order_number.toLowerCase().includes(query) ||
              order.name.toLowerCase().includes(query)
          )
          break
      }
    }

    // 날짜 필터링
    if (searchParams.startDate || searchParams.endDate) {
      filteredOrders = filteredOrders.filter((order) => {
        const orderDate = new Date(order.order_date)
        const startDate = searchParams.startDate
          ? new Date(searchParams.startDate)
          : null
        const endDate = searchParams.endDate
          ? new Date(searchParams.endDate)
          : null

        if (startDate && endDate) {
          return orderDate >= startDate && orderDate <= endDate
        } else if (startDate) {
          return orderDate >= startDate
        } else if (endDate) {
          return orderDate <= endDate
        }
        return true
      })
    }

    return filteredOrders
  }

  const restoreOrder: OrderOverView[] = getFilteredOrders()

  // 전체 필터링된 결과의 총 개수 (페이지당 보이는 개수와 무관)
  const totalCount = restoreData?.page_info?.total_item || 0

  useEffect(() => {
    if (!data?.data) return
    setPageInfo({
      total_page: data.data.page_info.total_page,
      total_item: data.data.page_info.total_item,
      current_page: data.data.page_info.current_page,
    })
  }, [data])

  useEffect(() => {
    return () => {
      reset()
    }
  }, [])

  // 주문 상태 드롭다운 핸들러
  const handleStatusChange = (status: string) => {
    setSelectedOrderStatus(status)
    // 필터가 열려있을 때만 실제 필터링 적용
    if (isFilterOpen) {
      // 여기서 실제 필터링 로직이 적용됨 (getFilteredOrders에서 처리)
    }
  }

  const handleStatusDropdownToggle = () => {
    setIsStatusDropdownOpen(!isStatusDropdownOpen)
  }

  return (
    <div className="flex flex-1 flex-col">
      {/* 주문 상태 필터 및 검색/필터/사이즈 드롭다운 */}
      <div className="flex flex-col gap-4 rounded-2xl bg-white p-4">
        <div className="mb-6">
          <div className="flex gap-4">
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="orderStatus"
                value="all"
                checked={orderStatusFilter === 'all'}
                onChange={(e) => {
                  setOrderStatusFilter(e.target.value)
                  setInProgressTab('')
                }}
                className="text-blue-primary"
              />
              <span className="text-sm font-medium">전체 {totalCount}</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="orderStatus"
                value="inProgress"
                checked={orderStatusFilter === 'inProgress'}
                onChange={(e) => {
                  setOrderStatusFilter(e.target.value)
                  setInProgressTab('')
                }}
                className="text-blue-primary"
              />
              <span className="text-sm font-medium">진행중 {inProgress}</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="orderStatus"
                value="completed"
                checked={orderStatusFilter === 'completed'}
                onChange={(e) => {
                  setOrderStatusFilter(e.target.value)
                  setInProgressTab('')
                }}
                className="text-blue-primary"
              />
              <span className="text-sm font-medium">완료 {completed}</span>
            </label>
          </div>
        </div>

        {/* 진행중 상태 탭 바 */}
        {orderStatusFilter === 'inProgress' && (
          <div className="mb-4 flex flex-wrap gap-2">
            {IN_PROGRESS_STATUSES.map((status) => (
              <button
                key={status.value}
                className={`rounded border px-4 py-2 text-sm font-medium transition-colors ${inProgressTab === status.value ? 'border-blue-400 bg-blue-100 text-blue-700' : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'}`}
                onClick={() => setInProgressTab(status.value)}
              >
                {status.label}{' '}
                <span className="ml-1 text-blue-500">
                  {inProgressDetail[status.value] || 0}
                </span>
              </button>
            ))}
            <button
              className={`rounded border px-4 py-2 text-sm font-medium transition-colors ${inProgressTab === '' ? 'border-blue-400 bg-blue-100 text-blue-700' : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'}`}
              onClick={() => setInProgressTab('')}
            >
              전체
            </button>
          </div>
        )}

        {/* 검색 및 기간 필터 */}
        <div className="mb-6">
          <FormProvider {...methods}>
            <AdminSearchBar
              label="주문 검색"
              options={[
                { label: '전체', value: 'all' },
                { label: '주문번호', value: 'orderNumber' },
                { label: '고객명', value: 'customerName' },
              ]}
              searchType={searchParams.searchType || 'all'}
              searchQuery={searchParams.searchQuery || ''}
              startDate={searchParams.startDate || null}
              endDate={searchParams.endDate || null}
              initialValues={{
                searchType: searchParams.searchType || 'all',
                searchQuery: searchParams.searchQuery || '',
                startDate: searchParams.startDate || null,
                endDate: searchParams.endDate || null,
              }}
              onSearch={onSearch}
              onReset={onReset}
            />
          </FormProvider>
        </div>

        {/* 결과 요약 및 필터 옵션 */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="h3">총</h3>
            <div className="h3 text-blue-primary">{totalCount || 0}</div>
            <h3 className="h3">건</h3>
          </div>
          <div className="flex items-center gap-2">
            <FilterButton
              isFilterOpen={isFilterOpen}
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            />
            <SizeDropdown
              size={searchParams.size || 10}
              onChangSize={(value) => {
                setSearchParams({ size: value })
              }}
            />
          </div>
        </div>

        {/* 주문 목록 영역 */}
        <section className="flex flex-1 flex-col space-y-6 p-6">
          {isLoading && (
            <div className="flex flex-1 items-center justify-center">
              Loading...
            </div>
          )}

          <DataTable
            data={restoreOrder || []}
            columns={OrderColumns({
              selectedStatus: selectedOrderStatus,
              onStatusChange: handleStatusChange,
              isStatusDropdownOpen: isStatusDropdownOpen,
              onStatusDropdownToggle: handleStatusDropdownToggle,
            })}
          />

          {/* 페이지네이션 */}
          <div className="flex justify-center">
            <Pagination
              totalPages={pageInfo.total_page || 0}
              currentPage={pageInfo.current_page || 1}
              onPageChange={(value) => {
                setSearchParams({
                  page: value,
                })
              }}
            />
          </div>
        </section>
      </div>
    </div>
  )
}

export default OrderViewsPage
