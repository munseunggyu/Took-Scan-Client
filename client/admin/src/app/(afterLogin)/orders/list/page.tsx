'use client'
import { getOrderOverviews } from '@/api'
import DeleteOrderModal from '@/app/_components/DeleteOrderModal'
import { Pagination } from '@/components'
import { OrderTable } from '@/components/Table/OrderManagementTable/OrderTable'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useModal } from '@tookscan/hooks'
import type { OrderStatus } from '@tookscan/types'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { orderSearchParams } from '../../_hooks'
import { AdminSearchBar } from '@/components/AdminSearchBar'
import { FilterButton } from '@/components/FilterButton'
import { useForm, FormProvider } from 'react-hook-form'
import SizeDropdown from '@/app/_components/SizeDropdown'

const OrderViewsPage = () => {
  const queryClient = useQueryClient()
  const { searchParams, setSearchParams, reset } = orderSearchParams()
  const [pageInfo, setPageInfo] = useState({
    total_page: 0,
    total_item: 0,
    current_page: 0,
  })
  const { openModal, closeModal } = useModal()
  const { data, isLoading } = useQuery({
    queryKey: ['orders', 'list', searchParams],
    queryFn: () => getOrderOverviews(searchParams),
  })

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
    startDate: string
    endDate: string
    searchQuery: string
  }) => {
    setSearchParams(params)
  }
  const restoreData = data?.data
  /**
   *
   * @param type
   */
  const handleAllSelect = (type: number) => {
    if (type === 1) {
      setSelectedOrder(
        restoreData?.orders?.map((order) => order.order_id) || []
      )
      return
    }
    setSelectedOrder([])
  }

  const restoreOrder = restoreData?.orders?.map((order) => ({
    ...order,
  }))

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

  const totalCount = restoreData?.page_info.total_item

  useEffect(() => {
    if (!data || !data.data) return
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
              <span className="text-sm font-medium">
                전체 {totalCount || 0}
              </span>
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
              <span className="text-sm font-medium">진행중 18</span>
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
              <span className="text-sm font-medium">완료 0</span>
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
            />
          </FormProvider>
        </div>

        {/* 결과 요약 및 필터 옵션 */}
        <div className="mb-4 flex items-center justify-between">
          <div className="text-blue-primary text-sm">
            총 {totalCount || 0}건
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
          {restoreOrder && restoreOrder.length > 0 ? (
            <OrderTable
              data={restoreOrder}
              setSelectedOrder={setSelectedOrder}
              handleAllSelect={handleAllSelect}
              selectedOrder={selectedOrder}
            />
          ) : (
            <div className="flex flex-1 items-center justify-center text-gray-500">
              <div className="text-center">
                <div className="text-lg font-medium">주문 목록 영역</div>
                <div className="text-sm">해당하는 데이터 목록 노출</div>
              </div>
            </div>
          )}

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
