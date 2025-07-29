'use client'
import { useGetOrderOverviews } from '@/api/orders/queries'
import { Pagination } from '@/components'
import { DataTable } from '@/components/Table/DataTable'
import { OrderColumns } from '@/components/Columns/OrderColumns'
import { cancelOrders } from '@/api/orders/apis'
import { AdminAltModal } from '@/components/common/AdminAltModal'
import {
  usePostCompanyArrived,
  usePostRecoveryCompleted,
} from '@/api/orders/mutations'
import { exportDeliveries, uploadTrackingNumbers } from '@/api/delivery'

import type { OrderStatus } from '@tookscan/types'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { orderSearchParams } from '../../_hooks'
import { AdminSearchBar } from '@/components/AdminSearchBar'
import { FilterButton } from '@/components/FilterButton'
import { useForm, FormProvider } from 'react-hook-form'
import SizeDropdown from '@/app/_components/SizeDropdown'
import type { OrderOverView } from '@/types/api'
import { useModal } from '@tookscan/hooks'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import FileUploadModal from '../../system/FileUploadModal'

// 필터 드롭다운 컴포넌트
const FilterDropdown = ({
  label,
  value,
  onChange,
  options,
  isOpen,
  onToggle,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
  isOpen: boolean
  onToggle: () => void
}) => {
  const selectedOption = options.find((option) => option.value === value)
  const displayText = selectedOption ? selectedOption.label : '전체'

  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className="body2 flex items-center gap-2 rounded-lg border border-gray-300 bg-white p-3 hover:bg-gray-50"
      >
        <span className="text-gray-600">{label}:</span>
        <span>{displayText}</span>
        <svg
          className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full z-10 mt-1 w-full rounded border border-gray-200 bg-white shadow-lg">
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                onChange(option.value)
                onToggle()
              }}
              className={`block w-full px-4 py-2 text-left text-sm hover:bg-gray-50 ${
                option.value === value ? 'bg-blue-50 text-blue-700' : ''
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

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

const COMPLETED_STATUSES = [
  { value: 'FILE_COMPLETED', label: '파일 작업완료' },
  { value: 'DELIVERY_COMPLETED', label: '택배 작업완료' },
  { value: 'CANCEL', label: '주문 취소' },
]

// 필터 옵션들
const ONE_DAY_SCAN_OPTIONS = [
  { value: 'all', label: '전체' },
  { value: 'true', label: '신청' },
  { value: 'false', label: '해당없음' },
]

const RECOVERY_OPTIONS = [
  { value: 'all', label: '전체' },
  { value: 'true', label: '신청' },
  { value: 'false', label: '해당없음' },
]

const AS_OPTIONS = [
  { value: 'all', label: '전체' },
  { value: 'true', label: '신청' },
  { value: 'false', label: '해당없음' },
]

const OrderViewsPage = () => {
  const { searchParams, setSearchParams, reset } = orderSearchParams()
  const [pageInfo, setPageInfo] = useState({
    total_page: 0,
    total_item: 0,
    current_page: 0,
  })
  const { data, isLoading } = useGetOrderOverviews(searchParams)
  const { openModal, closeModal } = useModal()
  const queryClient = useQueryClient()

  // 일괄 처리 mutations
  const { mutate: postCompanyArrived } = usePostCompanyArrived()
  const { mutate: postRecoveryCompleted } = usePostRecoveryCompleted()

  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [orderStatusFilter, setOrderStatusFilter] = useState('all')
  const [selectedOrderStatus, setSelectedOrderStatus] = useState('')
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false)
  const [selectedOrders, setSelectedOrders] = useState<string[]>([])

  // 추가 필터 상태들
  const [oneDayScanFilter, setOneDayScanFilter] = useState('all')
  const [recoveryFilter, setRecoveryFilter] = useState('all')
  const [asFilter, setAsFilter] = useState('all')

  // 필터 드롭다운 열림/닫힘 상태
  const [isOneDayScanDropdownOpen, setIsOneDayScanDropdownOpen] =
    useState(false)
  const [isRecoveryDropdownOpen, setIsRecoveryDropdownOpen] = useState(false)
  const [isAsDropdownOpen, setIsAsDropdownOpen] = useState(false)

  // 진행중 탭 상태
  const [inProgressTab, setInProgressTab] = useState('')
  // 완료 탭 상태
  const [completedTab, setCompletedTab] = useState('')

  // 현재 선택된 탭 확인
  const getCurrentTab = () => {
    if (orderStatusFilter === 'inProgress') {
      if (inProgressTab === 'APPLY_COMPLETED') return 'APPLY_COMPLETED'
      if (inProgressTab === 'SCAN_COMPLETED') return 'SCAN_COMPLETED'
      if (inProgressTab === 'RECOVERY_IN_PROGRESS')
        return 'RECOVERY_IN_PROGRESS'
    }
    return null
  }

  // 일괄 처리 버튼 렌더링
  const renderBulkActionButton = () => {
    const currentTab = getCurrentTab()
    const isDisabled = selectedOrders.length === 0

    if (currentTab === 'APPLY_COMPLETED') {
      return (
        <button
          onClick={handleBulkCompanyArrived}
          disabled={isDisabled}
          className={`body2 flex items-center justify-center rounded-lg p-3 transition-colors ${
            isDisabled
              ? 'cursor-not-allowed bg-gray-300 text-gray-500'
              : 'bg-blue-500 text-white hover:bg-blue-600'
          }`}
        >
          일괄 도착 확인
          {selectedOrders.length > 0 && (
            <span className="ml-2 rounded-full bg-red-500 px-2 py-1 text-xs text-white">
              {selectedOrders.length}
            </span>
          )}
        </button>
      )
    }

    if (currentTab === 'RECOVERY_IN_PROGRESS') {
      return (
        <button
          onClick={handleBulkRecoveryCompleted}
          disabled={isDisabled}
          className={`body2 flex items-center justify-center rounded-lg p-3 transition-colors ${
            isDisabled
              ? 'cursor-not-allowed bg-gray-300 text-gray-500'
              : 'bg-blue-500 text-white hover:bg-blue-600'
          }`}
        >
          일괄 복원 완료
          {selectedOrders.length > 0 && (
            <span className="ml-2 rounded-full bg-red-500 px-2 py-1 text-xs text-white">
              {selectedOrders.length}
            </span>
          )}
        </button>
      )
    }

    return null
  }

  const methods = useForm()
  const orderStatus = useSearchParams().get('order-status')

  // 주문 취소 mutation
  const cancelOrdersMutation = useMutation({
    mutationFn: (orderIds: string[]) => {
      return cancelOrders(orderIds)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders', 'list'] })
      setSelectedOrders([])
      closeModal()
    },
    onError: (error) => {
      console.error('[cancelOrdersMutation] 주문 취소 실패:', error)
    },
  })

  useEffect(() => {
    if (orderStatus) {
      setSearchParams({
        orderStatus: orderStatus as OrderStatus,
      })
    }
  }, [orderStatus, setSearchParams])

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
      // 검색 관련 파라미터들 제거
      searchType: undefined,
      searchQuery: undefined,
      startDate: undefined,
      endDate: undefined,
    })
    setOrderStatusFilter('all')
    setSelectedOrderStatus('')
    setSelectedOrders([])
    setInProgressTab('')
    setCompletedTab('')

    // 추가 필터들 리셋
    setOneDayScanFilter('all')
    setRecoveryFilter('all')
    setAsFilter('all')
  }

  const restoreData = data?.data

  // 상태별 카운트 계산
  const getStatusCounts = () => {
    if (!restoreData?.orders)
      return {
        inProgress: 0,
        completed: 0,
        inProgressDetail: {},
        completedDetail: {},
      }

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

    const inProgressCount = restoreData.orders.filter((order) =>
      inProgressStatuses.includes(order.order_status)
    ).length

    // 완료 상태 세분화 계산
    const allCompletedOrders = restoreData.orders.filter(
      (order) => order.order_status === 'ALL_COMPLETED'
    )

    const fileCompletedCount = allCompletedOrders.filter(
      (order) => !order.has_recovery_option
    ).length

    const deliveryCompletedCount = allCompletedOrders.filter(
      (order) => order.has_recovery_option
    ).length

    const cancelCount = restoreData.orders.filter(
      (order) => order.order_status === 'CANCEL'
    ).length

    const completedCount =
      fileCompletedCount + deliveryCompletedCount + cancelCount

    // 진행중 상세 카운트
    const inProgressDetail: Record<string, number> = {}
    inProgressStatuses.forEach((status) => {
      inProgressDetail[status] = restoreData.orders.filter(
        (order) => order.order_status === status
      ).length
    })

    // 완료 상세 카운트
    const completedDetail: Record<string, number> = {
      FILE_COMPLETED: fileCompletedCount,
      DELIVERY_COMPLETED: deliveryCompletedCount,
      CANCEL: cancelCount,
    }

    return {
      inProgress: inProgressCount,
      completed: completedCount,
      inProgressDetail,
      completedDetail,
    }
  }

  const { inProgress, completed, inProgressDetail, completedDetail } =
    getStatusCounts()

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
          ['ALL_COMPLETED', 'CANCEL'].includes(order.order_status)
        )
        // 완료 탭이 선택된 경우 해당 상태만 필터링
        if (completedTab) {
          if (completedTab === 'FILE_COMPLETED') {
            filteredOrders = filteredOrders.filter(
              (order) =>
                order.order_status === 'ALL_COMPLETED' &&
                !order.has_recovery_option
            )
          } else if (completedTab === 'DELIVERY_COMPLETED') {
            filteredOrders = filteredOrders.filter(
              (order) =>
                order.order_status === 'ALL_COMPLETED' &&
                order.has_recovery_option
            )
          } else if (completedTab === 'CANCEL') {
            filteredOrders = filteredOrders.filter(
              (order) => order.order_status === 'CANCEL'
            )
          }
        }
        break
      default:
        // 전체는 필터링하지 않음
        break
    }

    // 주문 상태 필터링 (드롭다운 필터)
    if (isFilterOpen && selectedOrderStatus) {
      if (selectedOrderStatus === 'FILE_COMPLETED') {
        filteredOrders = filteredOrders.filter(
          (order) =>
            order.order_status === 'ALL_COMPLETED' && !order.has_recovery_option
        )
      } else if (selectedOrderStatus === 'DELIVERY_COMPLETED') {
        filteredOrders = filteredOrders.filter(
          (order) =>
            order.order_status === 'ALL_COMPLETED' && order.has_recovery_option
        )
      } else {
        filteredOrders = filteredOrders.filter(
          (order) => order.order_status === selectedOrderStatus
        )
      }
    }

    // 원데이스캔 필터링
    if (
      isFilterOpen &&
      oneDayScanFilter !== 'all' &&
      (selectedOrderStatus === 'PAYMENT_COMPLETED' ||
        inProgressTab === 'PAYMENT_COMPLETED')
    ) {
      filteredOrders = filteredOrders.filter((order) => {
        if (oneDayScanFilter === 'true') return order.is_one_day_scan === true
        if (oneDayScanFilter === 'false') return order.is_one_day_scan === false
        return true
      })
    }

    // 복원여부 필터링
    if (
      isFilterOpen &&
      recoveryFilter !== 'all' &&
      (selectedOrderStatus === 'PAYMENT_COMPLETED' ||
        inProgressTab === 'PAYMENT_COMPLETED')
    ) {
      filteredOrders = filteredOrders.filter((order) => {
        if (recoveryFilter === 'true') return order.has_recovery_option === true
        if (recoveryFilter === 'false')
          return order.has_recovery_option === false
        return true
      })
    }

    // AS여부 필터링
    if (
      isFilterOpen &&
      asFilter !== 'all' &&
      (selectedOrderStatus === 'PAYMENT_COMPLETED' ||
        inProgressTab === 'PAYMENT_COMPLETED')
    ) {
      filteredOrders = filteredOrders.filter((order) => {
        if (asFilter === 'true') return order.is_as_in_progress === true
        if (asFilter === 'false') return order.is_as_in_progress === false
        return true
      })
    }

    // 검색어 필터링
    if (searchParams.searchQuery && searchParams.searchType) {
      const query = searchParams.searchQuery.toLowerCase()
      switch (searchParams.searchType) {
        case 'order-number':
          filteredOrders = filteredOrders.filter((order) =>
            order.order_number.toLowerCase().includes(query)
          )
          break
        case 'name':
          filteredOrders = filteredOrders.filter((order) =>
            order.name.toLowerCase().includes(query)
          )
          break
        case 'document-name':
          filteredOrders = filteredOrders.filter((order) =>
            order.documents.documents.some((doc) =>
              doc.name.toLowerCase().includes(query)
            )
          )
          break
        case 'tracking-number':
          filteredOrders = filteredOrders.filter(
            (order) =>
              order.tracking_number?.toLowerCase().includes(query) || false
          )
          break
        case 'email':
          // email은 OrderOverView에 없으므로 API에서 처리
          break
        case 'phone-number':
          // phone-number는 OrderOverView에 없으므로 API에서 처리
          break
        case 'address':
          // address는 OrderOverView에 없으므로 API에서 처리
          break
        case 'memo':
          filteredOrders = filteredOrders.filter(
            (order) => order.memo?.toLowerCase().includes(query) || false
          )
          break
        case 'all':
          filteredOrders = filteredOrders.filter(
            (order) =>
              order.order_number.toLowerCase().includes(query) ||
              order.name.toLowerCase().includes(query) ||
              order.documents.documents.some((doc) =>
                doc.name.toLowerCase().includes(query)
              ) ||
              order.tracking_number?.toLowerCase().includes(query) ||
              order.memo?.toLowerCase().includes(query) ||
              false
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
  }, [reset])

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

  // 체크박스 핸들러
  const handleOrderSelect = (orderId: string) => {
    setSelectedOrders((prev) =>
      prev.includes(orderId)
        ? prev.filter((id) => id !== orderId)
        : [...prev, orderId]
    )
  }

  const handleSelectAll = () => {
    if (selectedOrders.length === restoreOrder.length) {
      setSelectedOrders([])
    } else {
      setSelectedOrders(restoreOrder.map((order) => order.order_id))
    }
  }

  // 주문 취소 핸들러
  const handleCancelOrders = () => {
    if (selectedOrders.length === 0) return

    if (selectedOrders.length === 1) {
      // 단일 주문 취소
      openModal(
        <AdminAltModal
          title="주문 취소"
          image="/images/cancel-image.png"
          description="주문취소"
          handleChangeOrderStatus={() => {
            cancelOrdersMutation.mutate(selectedOrders)
          }}
          closeModal={closeModal}
          isError
        />
      )
    } else {
      // 다중 주문 취소
      openModal(
        <AdminAltModal
          title="주문 취소"
          image="/images/cancel-image.png"
          description={`총 ${selectedOrders.length}건의 주문 상태를\n주문취소로 변경합니다.`}
          handleChangeOrderStatus={() => {
            cancelOrdersMutation.mutate(selectedOrders)
          }}
          closeModal={closeModal}
          isError
        />
      )
    }
  }

  // 일괄 도착 확인 핸들러
  const handleBulkCompanyArrived = () => {
    if (selectedOrders.length === 0) return

    openModal(
      <AdminAltModal
        title="일괄 도착 확인"
        image="/images/arrive-image.png"
        description={`총 ${selectedOrders.length}건의 주문 상태를\n업체도착으로 변경합니다.`}
        handleChangeOrderStatus={() => {
          postCompanyArrived(selectedOrders, {
            onSuccess: () => {
              setSelectedOrders([])
              closeModal()
            },
            onError: (error) => {
              console.error('[postCompanyArrived] 일괄 도착 확인 실패:', error)
            },
          })
        }}
        closeModal={closeModal}
      />
    )
  }

  // 일괄 복원 완료 핸들러
  const handleBulkRecoveryCompleted = () => {
    if (selectedOrders.length === 0) return

    openModal(
      <AdminAltModal
        title="일괄 복원 완료"
        image="/images/delivery-image.png"
        description={`총 ${selectedOrders.length}건의 주문 상태를\n택배대기로 변경합니다.`}
        handleChangeOrderStatus={() => {
          postRecoveryCompleted(selectedOrders, {
            onSuccess: () => {
              setSelectedOrders([])
              closeModal()
            },
            onError: (error) => {
              console.error(
                '[postRecoveryCompleted] 일괄 복원 완료 실패:',
                error
              )
            },
          })
        }}
        closeModal={closeModal}
      />
    )
  }

  // 엑셀 내보내기 핸들러
  const handleExportExcel = async () => {
    if (selectedOrders.length === 0) {
      alert('내보낼 주문을 선택해주세요.')
      return
    }

    try {
      const blob = await exportDeliveries(selectedOrders)
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `delivery_list_${new Date().toISOString().split('T')[0]}.xlsx`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('엑셀 내보내기 실패:', error)
      alert('엑셀 내보내기에 실패했습니다.')
    }
  }

  // 엑셀 업로드 핸들러
  const handleUploadExcel = () => {
    openModal(
      <FileUploadModal
        fileType="excel"
        onUpload={(files) => {
          if (files.length > 0) {
            uploadTrackingNumbers(files[0])
              .then(() => {
                queryClient.invalidateQueries({ queryKey: ['orders', 'list'] })
                alert('운송장 번호가 성공적으로 등록되었습니다.')
              })
              .catch((error) => {
                console.error('운송장 번호 등록 실패:', error)
                alert('운송장 번호 등록에 실패했습니다.')
              })
          }
        }}
      />
    )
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
                  setCompletedTab('')
                  setSelectedOrders([])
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
                  setCompletedTab('')
                  setSelectedOrders([])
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
                  setCompletedTab('')
                  setSelectedOrders([])
                }}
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
                { label: '주문번호', value: 'order-number' },
                { label: '주문자', value: 'name' },
                { label: '책이름', value: 'document-name' },
                { label: '운송장번호', value: 'tracking-number' },
                { label: '이메일', value: 'email' },
                { label: '전화번호', value: 'phone-number' },
                { label: '주소', value: 'address' },
                { label: '메모', value: 'memo' },
              ]}
              searchType={searchParams.searchType || 'all'}
              searchQuery={searchParams.searchQuery || ''}
              startDate={searchParams.startDate || null}
              endDate={searchParams.endDate || null}
              onSearch={onSearch}
              onReset={onReset}
            />
          </FormProvider>
        </div>

        {/* 진행중 상태 탭 바 */}
        {orderStatusFilter === 'inProgress' && (
          <div className="mb-4 flex items-center border-b border-gray-200">
            <button
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                inProgressTab === ''
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setInProgressTab('')}
            >
              전체 {inProgress}
            </button>
            {IN_PROGRESS_STATUSES.map((status) => (
              <button
                key={status.value}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  inProgressTab === status.value
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setInProgressTab(status.value)}
              >
                {status.label} {inProgressDetail[status.value] || 0}
              </button>
            ))}
          </div>
        )}

        {/* 완료 상태 탭 바 */}
        {orderStatusFilter === 'completed' && (
          <div className="mb-4 flex items-center border-b border-gray-200">
            <button
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                completedTab === ''
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setCompletedTab('')}
            >
              전체 {completed}
            </button>
            {COMPLETED_STATUSES.map((status) => (
              <button
                key={status.value}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  completedTab === status.value
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setCompletedTab(status.value)}
              >
                {status.label} {completedDetail[status.value] || 0}
              </button>
            ))}
          </div>
        )}

        {/* 결과 요약 및 필터 옵션 */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="h3">총</h3>
            <div className="h3 text-blue-primary">{totalCount || 0}</div>
            <h3 className="h3">건</h3>
            {selectedOrders.length > 0 && (
              <>
                <span className="text-gray-500">
                  {selectedOrders.length}개 선택
                </span>
              </>
            )}
          </div>
          <div className="flex items-center gap-2">
            {/* 결제완료 상태일 때만 추가 필터들 표시 */}
            {(selectedOrderStatus === 'PAYMENT_COMPLETED' ||
              inProgressTab === 'PAYMENT_COMPLETED') && (
              <>
                <FilterDropdown
                  label="원데이스캔"
                  value={oneDayScanFilter}
                  onChange={setOneDayScanFilter}
                  options={ONE_DAY_SCAN_OPTIONS}
                  isOpen={isOneDayScanDropdownOpen}
                  onToggle={() =>
                    setIsOneDayScanDropdownOpen(!isOneDayScanDropdownOpen)
                  }
                />
                <FilterDropdown
                  label="복원 여부"
                  value={recoveryFilter}
                  onChange={setRecoveryFilter}
                  options={RECOVERY_OPTIONS}
                  isOpen={isRecoveryDropdownOpen}
                  onToggle={() =>
                    setIsRecoveryDropdownOpen(!isRecoveryDropdownOpen)
                  }
                />
                <FilterDropdown
                  label="AS 여부"
                  value={asFilter}
                  onChange={setAsFilter}
                  options={AS_OPTIONS}
                  isOpen={isAsDropdownOpen}
                  onToggle={() => setIsAsDropdownOpen(!isAsDropdownOpen)}
                />
              </>
            )}
            <FilterButton
              isFilterOpen={isFilterOpen}
              onClick={() => {
                setIsFilterOpen(!isFilterOpen)
                // 필터가 닫힐 때 모든 드롭다운도 닫기
                if (isFilterOpen) {
                  setIsOneDayScanDropdownOpen(false)
                  setIsRecoveryDropdownOpen(false)
                  setIsAsDropdownOpen(false)
                }
              }}
            />
            <SizeDropdown
              size={searchParams.size || 10}
              onChangSize={(value) => {
                setSearchParams({ size: value })
              }}
            />
            {orderStatusFilter === 'inProgress' && (
              <button
                onClick={handleCancelOrders}
                disabled={selectedOrders.length === 0}
                className="body2 items-center justify-center rounded-lg border border-red-500 bg-white p-3 text-red-500 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                주문 취소
              </button>
            )}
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
              selectedOrders: selectedOrders,
              onOrderSelect: handleOrderSelect,
              onSelectAll: handleSelectAll,
              showCheckbox: orderStatusFilter === 'inProgress',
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

          {/* 일괄 처리 버튼 및 엑셀 버튼들 */}
          <div className="flex justify-end gap-2">
            {renderBulkActionButton()}
            {/* 택배대기 탭에서만 엑셀 버튼들 표시 */}
            {inProgressTab === 'POST_WAITING' && (
              <>
                <button
                  onClick={handleExportExcel}
                  disabled={selectedOrders.length === 0}
                  className="body2 flex items-center justify-center rounded-lg border border-gray-300 bg-white p-3 text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  엑셀 내보내기
                </button>
                <button
                  onClick={handleUploadExcel}
                  className="body2 flex items-center justify-center rounded-lg bg-blue-500 p-3 text-white hover:bg-blue-600"
                >
                  엑셀 업로드
                </button>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

export default OrderViewsPage
