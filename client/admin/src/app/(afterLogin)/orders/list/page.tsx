'use client'
import { useGetOrderOverviews } from '@/api/orders/queries'
import DeleteOrderModal from '@/app/_components/DeleteOrderModal'
import { Pagination } from '@/components'
import { DataTable } from '@/components/Table/DataTable'
import { OrderColumns } from '@/components/Columns/OrderColumns'
import { useQueryClient } from '@tanstack/react-query'
import { useModal } from '@tookscan/hooks'
import type { OrderStatus } from '@tookscan/types'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { orderSearchParams } from '../../_hooks'
import { AdminSearchBar } from '@/components/AdminSearchBar'
import { FilterButton } from '@/components/FilterButton'
import { useForm, FormProvider } from 'react-hook-form'
import SizeDropdown from '@/app/_components/SizeDropdown'
import type { OrderOverView } from '@/types/api'

const OrderViewsPage = () => {
  const queryClient = useQueryClient()
  const { searchParams, setSearchParams, reset } = orderSearchParams()
  const [pageInfo, setPageInfo] = useState({
    total_page: 0,
    total_item: 0,
    current_page: 0,
  })
  const { openModal, closeModal } = useModal()
  const { data, isLoading } = useGetOrderOverviews(searchParams)

  const [selectedOrder, setSelectedOrder] = useState<string[]>([])
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [orderStatusFilter, setOrderStatusFilter] = useState('all')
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
  }

  const restoreData = data?.data

  // 상태별 카운트 계산
  const getStatusCounts = () => {
    if (!restoreData?.orders) return { inProgress: 0, completed: 0 }

    const inProgressStatuses = [
      'PAYMENT_COMPLETED',
      'SCAN_IN_PROGRESS',
      'SCAN_COMPLETED',
    ]
    const completedStatuses = [
      'RECOVERY_IN_PROGRESS',
      'POST_WAITING',
      'ALL_COMPLETED',
    ]

    const inProgressCount = restoreData.orders.filter((order) =>
      inProgressStatuses.includes(order.order_status)
    ).length

    const completedCount = restoreData.orders.filter((order) =>
      completedStatuses.includes(order.order_status)
    ).length

    return { inProgress: inProgressCount, completed: completedCount }
  }

  const { inProgress, completed } = getStatusCounts()

  // 필터링된 주문 목록
  const getFilteredOrders = () => {
    if (!restoreData?.orders) return []

    let filteredOrders = restoreData.orders

    // 상태별 필터링
    switch (orderStatusFilter) {
      case 'inProgress':
        filteredOrders = filteredOrders.filter((order) =>
          ['PAYMENT_COMPLETED', 'SCAN_IN_PROGRESS', 'SCAN_COMPLETED'].includes(
            order.order_status
          )
        )
        break
      case 'completed':
        filteredOrders = filteredOrders.filter((order) =>
          ['RECOVERY_IN_PROGRESS', 'POST_WAITING', 'ALL_COMPLETED'].includes(
            order.order_status
          )
        )
        break
      default:
        // 전체는 필터링하지 않음
        break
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
  console.log('restoreOrder:', restoreOrder)

  const sizeOptions = [
    {
      label: '10개씩 보기',
      value: 10,
    },
    {
      label: '20개씩 보기',
      value: 20,
    },
    {
      label: '30개씩 보기',
      value: 30,
    },
  ]

  // 전체 필터링된 결과의 총 개수 (페이지당 보이는 개수와 무관)
  const totalCount = restoreData?.page_info?.total_item || 0

  /**
   *
   * @param type
   */
  const handleAllSelect = (type: number) => {
    if (type === 1) {
      const currentOrders = getFilteredOrders()
      setSelectedOrder(currentOrders.map((order) => order.order_id) || [])
      return
    }
    setSelectedOrder([])
  }

  useEffect(() => {
    if (!data?.data) return
    setPageInfo({
      total_page: data.data.page_info.total_page,
      total_item: data.data.page_info.total_item,
      current_page: data.data.page_info.current_page,
    })
  }, [data])

  const handleDeleteOrderModal = () => {
    openModal(
      <DeleteOrderModal
        orderIds={selectedOrder}
        onClose={closeModal}
        onSuccess={() => {
          setSelectedOrder([])
          // fetchOrderList()
          queryClient.invalidateQueries({
            predicate: (query) => {
              const queryKey = query.queryKey
              return queryKey[0] === 'orders' && queryKey[1] === 'list'
            },
          })
        }}
      />
    )
  }

  useEffect(() => {
    return () => {
      reset()
    }
  }, [])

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
                onChange={(e) => setOrderStatusFilter(e.target.value)}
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
                onChange={(e) => setOrderStatusFilter(e.target.value)}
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
                onChange={(e) => setOrderStatusFilter(e.target.value)}
                className="text-blue-primary"
              />
              <span className="text-sm font-medium">완료 {completed}</span>
            </label>
          </div>
        </div>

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
              setSelectedOrder,
              handleAllSelect,
              selectedOrder,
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
