'use client'
import { deliveriesSummary } from '@/api/restore'
import { Pagination, SearchBar, SelectBar } from '@/components'
import { RestoreTable } from '@/components/Table/DeliverManagementTanle/RestoreTable'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

const restorationPage = () => {
  const initialSearchParams = {
    page: 1,
    size: 10,
    search: '',
    startDate: '',
    endDate: '',
    searchType: '',
  }
  const [searchParams, setSearchParams] = useState(initialSearchParams)
  const { data, isLoading } = useQuery({
    queryKey: ['delivery', 'restoration', searchParams],
    queryFn: () => deliveriesSummary(searchParams),
    staleTime: 20 * 1000,
  })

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
  const resotreData = data?.data

  const restoreOrder = resotreData?.orders?.map((order) => ({
    ...order,
    buttonText: 'wow',
    isChecked: false,
  }))

  const totalCount = resotreData?.page_info.total_item

  return (
    <div>
      <SearchBar onSearch={onSearch} />
      <section className="mt-4 space-y-6 rounded-3xl bg-white p-6">
        <SelectBar selectedCount={0} />
        {isLoading && 'Loading...'}
        {restoreOrder && <RestoreTable data={restoreOrder} />}
        <div className="button2 text-text-assistive">
          검색결과: {totalCount}
        </div>
        <Pagination
          totalPages={resotreData?.page_info.total_page || 0}
          onPageChange={(value) => {
            setSearchParams((prev) => ({
              ...prev,
              page: value,
            }))
          }}
        />
      </section>
    </div>
  )
}

export default restorationPage
