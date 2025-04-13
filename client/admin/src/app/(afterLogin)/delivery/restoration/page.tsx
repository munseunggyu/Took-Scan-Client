'use client'
import { deliveriesSummary } from '@/api/restore'
import { Pagination, SearchBar, SelectBar } from '@/components'
import { RestoreTable } from '@/components/Table/DeliverManagementTanle/RestoreTable'
import { useQuery } from '@tanstack/react-query'
import { formatDate, Icon } from '@tookscan/components'
import { useState } from 'react'
import { useRecovery } from './_hooks/useRecovery'

const restorationPage = () => {
  const startDate = formatDate(
    new Date(new Date().setMonth(new Date().getMonth() - 1)),
  )
  const sizeOption = [10, 20, 30]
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
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const { data, isLoading } = useQuery({
    queryKey: [
      'delivery',
      'restoration',
      searchParams.searchQuery,
      searchParams.page,
      searchParams.searchType,
      searchParams.startDate,
      searchParams.endDate,
      searchParams.size,
    ],
    queryFn: () => deliveriesSummary(searchParams),
  })
  const [selectedOrder, setSelectedOrder] = useState<string[]>([])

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
        restoreData?.orders?.map((order) => order.order_id) || [],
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
    <div className="flex flex-1 flex-col">
      <SearchBar
        onSearch={onSearch}
        searchParams={{
          searchType: searchParams.searchType,
          searchQuery: searchParams.searchQuery,
          endDate: searchParams.endDate,
          startDate: searchParams.startDate,
        }}
      />
      <section className="mt-4 flex flex-1 flex-col space-y-6 rounded-3xl bg-white p-6">
        <div className="relative ml-auto">
          <button
            className="flex items-center gap-2 whitespace-nowrap"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <span className="text-sm font-semibold">
              {searchParams.size}개씩 보기
            </span>
            <Icon
              id="control"
              className="relative bottom-[2px] rotate-180 text-text-assistive"
              width={16}
              height={16}
            />
          </button>
          {isDropdownOpen && (
            <div className="absolute left-0 top-full z-50 mt-2 w-[8rem] rounded-md bg-white shadow-md">
              {sizeOption.map((option) => (
                <button
                  key={option}
                  className="block w-full px-4 py-2 hover:bg-gray-100"
                  onClick={() => {
                    setSearchParams((prev) => ({
                      ...prev,
                      size: option,
                    }))
                    setIsDropdownOpen(false)
                  }}
                >
                  {option}개씩 보기
                </button>
              ))}
            </div>
          )}
        </div>
        <SelectBar
          selectedCount={selectedOrder.length}
          extraActionText="일괄 복원완료"
          onExtraAction={onExtraAction}
        />
        {isLoading && (
          <div className="flex flex-1 items-center justify-center">
            Loading...
          </div>
        )}
        {restoreOrder ? (
          restoreOrder.length > 0 ? (
            <RestoreTable
              data={restoreOrder}
              setSelectedOrder={setSelectedOrder}
              handleAllSelect={handleAllSelect}
              selectedOrder={selectedOrder}
            />
          ) : (
            <div className="flex flex-1 items-center justify-center">
              복원할 아이템이 없습니다
            </div>
          )
        ) : null}

        <div
          className="button2 text-text-assistive"
          style={{ marginTop: 'auto' }}
        >
          검색결과: {totalCount}
        </div>
        <div className="flex justify-center">
          <Pagination
            totalPages={restoreData?.page_info.total_page || 0}
            currentPage={restoreData?.page_info.current_page || 1}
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
