'use client'
import { deliveriesSummary } from '@/api/restore'
import { Pagination, SearchBar, SelectBar } from '@/components'
import { RestoreTable } from '@/components/Table/DeliverManagementTanle/RestoreTable'
import { useQuery } from '@tanstack/react-query'
import { formatDate } from '@tookscan/components'
import { useState } from 'react'
import { useRecovery } from './_hooks/useRecovery'

const restorationPage = () => {
  const startDate = formatDate(
    new Date(new Date().setMonth(new Date().getMonth() - 1))
  )
  const endDate = formatDate(new Date())
  const initialSearchParams = {
    page: 1,
    size: 10,
    searchQuery: '',
    startDate,
    endDate,
    searchType: 'order-number',
  }
  const [searchParams, setSearchParams] = useState(initialSearchParams)
  const { data, isLoading } = useQuery({
    queryKey: ['delivery', 'restoration', searchParams.searchQuery],
    queryFn: () => deliveriesSummary(searchParams),
  })
  const [selectedOrder, setSelectedOrder] = useState<number[]>([])

  const onSearch = (params: {
    searchType: string
    startDate: string
    endDate: string
    searchQuery: string
  }) => {
    setSearchParams((prev) => ({
      ...prev,
      ...params,
    }))
  }
  const restoreData = data?.data

  /**
   *
   * @param type 1: 전체선택, 2: 전체해제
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
  const { handleOpenModal } = useRecovery(handleAllSelect)

  const onExtraAction = () => {
    if (selectedOrder.length === 0) return
    handleOpenModal(selectedOrder)
  }

  const restoreOrder = restoreData?.orders?.map((order) => ({
    ...order,
    buttonText: '복원완료',
    isChecked: false,
  }))

  const totalCount = restoreData?.page_info.total_item

  return (
    <div>
      <SearchBar onSearch={onSearch} />
      <section className="mt-4 space-y-6 rounded-3xl bg-white p-6">
        <SelectBar
          selectedCount={selectedOrder.length}
          extraActionText="일괄 복원완료"
          onExtraAction={onExtraAction}
        />
        {isLoading && 'Loading...'}
        {restoreOrder && (
          <RestoreTable
            data={restoreOrder}
            setSelectedOrder={setSelectedOrder}
            handleAllSelect={handleAllSelect}
            selectedOrder={selectedOrder}
          />
        )}
        <div className="button2 text-text-assistive">
          검색결과: {totalCount}
        </div>
        <div className="flex justify-center">
          <Pagination
            totalPages={restoreData?.page_info.total_page || 0}
            onPageChange={(value) => {
              setSearchParams((prev) => ({
                ...prev,
                page: value,
              }))
            }}
          />
        </div>
      </section>
    </div>
  )
}

export default restorationPage
