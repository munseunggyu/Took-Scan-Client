'use client'
import { getOrderOverviews } from '@/api'
import DeleteOrderModal from '@/app/_components/DeleteOrderModal'
import { Pagination, SearchBar, SelectBar } from '@/components'
import DropDown from '@/components/DropDownOld'
import { OrderTable } from '@/components/Table/OrderManagementTable/OrderTable'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Icon } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import type { OrderStatus } from '@tookscan/types'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { orderSearchParams } from '../../_hooks'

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
      <SearchBar
        onSearch={onSearch}
        searchParams={{
          searchType: searchParams.searchType!,
          searchQuery: searchParams.searchQuery!,
          endDate: searchParams.endDate!,
          startDate: searchParams.startDate!,
        }}
      />
      <section className="mt-4 flex flex-1 flex-col space-y-6 rounded-3xl bg-white p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-[1.5rem] font-semibold">
            전체{' '}
            <span className="text-blue-primary">{pageInfo.total_item}</span>
          </h1>
          <div className="relative ml-auto">
            <DropDown
              options={sizeOptions}
              onChange={(value) => {
                setSearchParams({ size: value as number })
              }}
            >
              <div className="flex items-center gap-2 whitespace-nowrap">
                <span className="text-sm font-semibold">
                  {searchParams.size}개씩 보기
                </span>
                <Icon
                  id="control"
                  className="text-text-assistive relative bottom-[2px] rotate-180"
                  width={16}
                  height={16}
                />
              </div>
            </DropDown>
          </div>
        </div>
        <SelectBar
          onDelete={handleDeleteOrderModal}
          selectedCount={selectedOrder.length}
        />
        {isLoading && (
          <div className="flex flex-1 items-center justify-center">
            Loading...
          </div>
        )}
        {restoreOrder && (
          <OrderTable
            data={restoreOrder}
            setSelectedOrder={setSelectedOrder}
            handleAllSelect={handleAllSelect}
            selectedOrder={selectedOrder}
          />
        )}
        <div
          className="button2 text-text-assistive"
          style={{ marginTop: 'auto' }}
        >
          검색결과: {totalCount}
        </div>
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
  )
}

export default OrderViewsPage
