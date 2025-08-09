import type { GetOrderListParams } from '@/api'
import type { OrderStatus } from '@/types'
import { orderStatusSteps } from '@/utils'
import { useBottomSheet } from '@tookscan/hooks'
import { OrderFilterBottomSheetContainer } from '../_components'

export const useOrderListFilter = ({
  searchParams,
  setSearchParams,
}: {
  searchParams: GetOrderListParams
  setSearchParams: (params: GetOrderListParams) => void
}) => {
  const { open, close } = useBottomSheet()

  const dateOptions = [
    {
      label: '전체',
      value: 'all',
    },
    {
      label: '일주일',
      value: 'week',
    },
    {
      label: '1개월',
      value: '1month',
    },
    {
      label: '3개월',
      value: '3months',
    },
    {
      label: '6개월',
      value: '6months',
    },
    {
      label: '1년',
      value: '1year',
    },
    {
      label: '3년',
      value: '3years',
    },
  ]
  const statusOptions = [
    {
      label: '전체',
      value: 'all',
    },
    ...orderStatusSteps,
  ]

  const dateLabel =
    searchParams.searchDuration === 'all'
      ? '전체 기간'
      : dateOptions.find(
          (option) => option.value === searchParams.searchDuration
        )?.label

  const statusLabel = statusOptions.find(
    (option) => option.value === searchParams.orderStatus
  )?.label

  const handleOrderDateFilter = (value: string) => {
    let startDate = undefined
    let endDate = undefined
    if (searchParams.searchDuration === 'all') {
      startDate = undefined
      endDate = undefined
    }
    if (searchParams.searchDuration === 'week') {
      startDate = new Date().toISOString().split('T')[0]
      endDate = new Date(new Date().setDate(new Date().getDate() + 7))
        .toISOString()
        .split('T')[0]
    }
    if (searchParams.searchDuration === '1month') {
      startDate = new Date().toISOString().split('T')[0]
      endDate = new Date(new Date().setMonth(new Date().getMonth() + 1))
        .toISOString()
        .split('T')[0]
    }
    if (searchParams.searchDuration === '3months') {
      startDate = new Date().toISOString().split('T')[0]
      endDate = new Date(new Date().setMonth(new Date().getMonth() + 3))
        .toISOString()
        .split('T')[0]
    }
    if (searchParams.searchDuration === '6months') {
      startDate = new Date().toISOString().split('T')[0]
      endDate = new Date(new Date().setMonth(new Date().getMonth() + 6))
        .toISOString()
        .split('T')[0]
    }
    if (searchParams.searchDuration === '1year') {
      startDate = new Date().toISOString().split('T')[0]
      endDate = new Date(new Date().setFullYear(new Date().getFullYear() + 1))
        .toISOString()
        .split('T')[0]
    }
    if (searchParams.searchDuration === '3years') {
      startDate = new Date().toISOString().split('T')[0]
      endDate = new Date(new Date().setFullYear(new Date().getFullYear() + 3))
        .toISOString()
        .split('T')[0]
    }
    setSearchParams({
      ...searchParams,
      searchDuration: value,
      startDate,
      endDate,
    })
    close()
  }
  const openOrderDateFilter = () => {
    open(
      <OrderFilterBottomSheetContainer
        options={dateOptions}
        title="조회 기간"
        searchValue={searchParams.searchDuration}
        onClick={handleOrderDateFilter}
        onClose={close}
      />
    )
  }
  const handleOrderStatusFilter = (value: OrderStatus | 'all') => {
    setSearchParams({ ...searchParams, orderStatus: value })
    close()
  }
  const openOrderStatusFilter = () => {
    open(
      <OrderFilterBottomSheetContainer
        options={statusOptions}
        title="상태 선택"
        searchValue={searchParams.orderStatus}
        onClick={(value) => {
          handleOrderStatusFilter(value as OrderStatus)
        }}
        onClose={close}
      />
    )
  }

  return {
    openOrderDateFilter,
    openOrderStatusFilter,
    dateLabel,
    statusLabel,
  }
}
