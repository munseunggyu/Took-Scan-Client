'use client'
import { exportDeliveries, uploadTrackingNumbers } from '@/api/delivery'
import { cancelOrders } from '@/api/orders/apis'
import { orderKeys } from '@/api/orders/keys'
import {
  usePostCompanyArrived,
  usePostRecoveryCompleted,
} from '@/api/orders/mutations'
import { useGetOrderOverviews } from '@/api/orders/queries'
import { Pagination } from '@/components'
import { OrderColumns } from '@/components/Columns/OrderColumns'
import { AdminAltModal } from '@/components/common/AdminAltModal'
import { DataTable } from '@/components/Table/DataTable'

import type { OrderOverView } from '@/api/orders'
import SizeDropdown from '@/app/_components/SizeDropdown'
import { Dropdown } from '@/components'
import { AdminSearchBar } from '@/components/AdminSearchBar'
import { FilterButton } from '@/components/FilterButton'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useModal } from '@tookscan/hooks'
import type { OrderStatus } from '@tookscan/types'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { orderSearchParams } from '../../_hooks'
import FileUploadModal from '../../system/FileUploadModal'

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
  { value: 'all', label: '원데이스캔: 전체' },
  { value: 'true', label: '원데이스캔: 신청' },
  { value: 'false', label: '원데이스캔: 해당없음' },
]

const RECOVERY_OPTIONS = [
  { value: 'all', label: '복원여부: 전체' },
  { value: 'true', label: '복원여부: 신청' },
  { value: 'false', label: '복원여부: 해당없음' },
]

const AS_OPTIONS = [
  { value: 'all', label: 'AS여부: 전체' },
  { value: 'true', label: 'AS여부: 신청' },
  { value: 'false', label: 'AS여부: 해당없음' },
]

const OrderViewsPage = () => {
  const { searchParams, setSearchParams, reset } = orderSearchParams()
  const [pageInfo, setPageInfo] = useState({
    total_page: 0,
    total_item: 0,
    current_page: 0,
  })

  // URL에서 파라미터 읽기
  const urlSearchParams = useSearchParams()
  const customerId = urlSearchParams.get('customerId')
  const customerName = urlSearchParams.get('name')
  const isAsInProgress = urlSearchParams.get('is_as_in_progress')

  // finalSearchParams는 상태 선언 이후에 계산해야 함
  // const finalSearchParams는 아래 상태 선언 이후로 이동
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
      // order 도메인 쿼리들 (계층적 무효화)
      queryClient.invalidateQueries({ queryKey: orderKeys.all })
      // 다른 도메인 쿼리들 (개별 무효화)
      queryClient.invalidateQueries({ queryKey: ['customers'] })
      queryClient.invalidateQueries({ queryKey: ['statistics'] })
      setSelectedOrders([])
      closeModal()
    },
    onError: (error) => {
      console.error('[cancelOrdersMutation] 주문 취소 실패:', error)
    },
  })

  // completed-tab 파라미터를 컴포넌트 최상위에서 가져오기
  const completedTabParam = useSearchParams().get('completed-tab')

  useEffect(() => {
    // sessionStorage에서 WorkStatusButton에서 전달받은 상태 정보 확인
    const selectedStatus = sessionStorage.getItem('selectedOrderStatus')

    if (selectedStatus) {
      // sessionStorage에서 상태 정보를 읽어서 자동으로 필터링 적용
      const status = selectedStatus as OrderStatus

      if (status === 'ALL_COMPLETED') {
        setOrderStatusFilter('completed')
        // 작업완료는 완료 탭의 전체로 이동
        setCompletedTab('')
      } else if (status === 'CANCEL') {
        setOrderStatusFilter('completed')
        // 주문취소는 완료 탭의 주문취소로 이동
        setCompletedTab('CANCEL')
      } else if (
        [
          'APPLY_COMPLETED',
          'COMPANY_ARRIVED',
          'PAYMENT_WAITING',
          'PAYMENT_COMPLETED',
          'SCAN_IN_PROGRESS',
          'SCAN_COMPLETED',
          'RECOVERY_IN_PROGRESS',
          'POST_WAITING',
        ].includes(status)
      ) {
        setOrderStatusFilter('inProgress')
        setInProgressTab(status)
      }

      // 사용 후 sessionStorage에서 제거
      sessionStorage.removeItem('selectedOrderStatus')
    } else if (orderStatus) {
      // 기존 URL 파라미터 처리 로직
      const newSearchParams: Record<string, string> = {
        orderStatus: orderStatus as OrderStatus,
      }

      setSearchParams(newSearchParams)

      // orderStatus에 따라 적절한 탭 설정
      if (orderStatus === 'completed') {
        setOrderStatusFilter('completed')
        if (completedTabParam) {
          setCompletedTab(completedTabParam)
        }
      } else if (orderStatus === 'ALL_COMPLETED') {
        setOrderStatusFilter('completed')
        // 작업완료는 완료 탭의 전체로 이동
        setCompletedTab('')
      } else if (orderStatus === 'CANCEL') {
        setOrderStatusFilter('completed')
        // 주문취소는 완료 탭의 주문취소로 이동
        setCompletedTab('CANCEL')
      } else if (
        [
          'APPLY_COMPLETED',
          'COMPANY_ARRIVED',
          'PAYMENT_WAITING',
          'PAYMENT_COMPLETED',
          'SCAN_IN_PROGRESS',
          'SCAN_COMPLETED',
          'RECOVERY_IN_PROGRESS',
          'POST_WAITING',
        ].includes(orderStatus)
      ) {
        setOrderStatusFilter('inProgress')
        setInProgressTab(orderStatus)
      } else {
        // 기타 상태들
        setOrderStatusFilter('all')
        setInProgressTab('')
        setCompletedTab('')
      }
    }
  }, [orderStatus, setSearchParams, completedTabParam])

  // 윈도우 환경에서의 쿼리 무효화를 위한 useEffect (컴포넌트 마운트 시 한 번만)
  useEffect(() => {
    // 컴포넌트 마운트 시 초기 쿼리 무효화
    const invalidateQueries = () => {
      // order 도메인 쿼리들 (계층적 무효화)
      queryClient.invalidateQueries({ queryKey: orderKeys.all })
      // 다른 도메인 쿼리들 (개별 무효화)
      queryClient.invalidateQueries({ queryKey: ['customers'] })
      queryClient.invalidateQueries({ queryKey: ['statistics'] })
    }

    // 윈도우 환경에서도 즉시 반영되도록 설정
    invalidateQueries()

    // 윈도우 환경에서 포커스 시 쿼리 무효화 (선택사항)
    const handleFocus = () => {
      invalidateQueries()
    }

    window.addEventListener('focus', handleFocus)

    return () => {
      window.removeEventListener('focus', handleFocus)
    }
  }, [queryClient])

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
      // URL 파라미터들도 제거
      customerId: undefined,
      name: undefined,
      isAsInProgress: undefined,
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
    setIsFilterOpen(false)
  }

  // 상태별 카운트 계산

  const getStatusCounts = (
    restoreData:
      | {
          orders_info?: {
            overall_total_count?: number
            overall_in_progress_count?: number
            overall_completed_count?: number
            apply_completed_count?: number
            company_arrived_count?: number
            payment_waiting_count?: number
            payment_completed_count?: number
            scan_in_progress_count?: number
            scan_completed_count?: number
            recovery_in_progress_count?: number
            post_waiting_count?: number
            cancel_count?: number
          }
          orders?: OrderOverView[]
        }
      | undefined,
    isLoading: boolean,
    previousCounts: {
      total: number
      inProgress: number
      completed: number
      inProgressDetail: Record<string, number>
      completedDetail: Record<string, number>
    } | null
  ) => {
    // 로딩 중이고 이전 데이터가 있으면 이전 데이터 유지 (깜빡임 방지)
    if (isLoading && previousCounts && !restoreData?.orders_info) {
      return previousCounts
    }

    // 데이터가 없으면 0 반환

    if (!restoreData?.orders_info) {
      return {
        total: 0,
        inProgress: 0,
        completed: 0,
        inProgressDetail: {},
        completedDetail: {},
      }
    }


    // API에서 받은 overall 카운트 사용 (필터링과 무관한 전체 개수)
    const totalCount = restoreData.orders_info.overall_total_count || 0

    const inProgressCount =
      restoreData.orders_info.overall_in_progress_count || 0
    const completedCount = restoreData.orders_info.overall_completed_count || 0

    // 진행중 상세 카운트 - API 응답값 사용
    const inProgressDetail: Record<string, number> = {
      APPLY_COMPLETED: restoreData.orders_info.apply_completed_count || 0,
      COMPANY_ARRIVED: restoreData.orders_info.company_arrived_count || 0,
      PAYMENT_WAITING: restoreData.orders_info.payment_waiting_count || 0,
      PAYMENT_COMPLETED: restoreData.orders_info.payment_completed_count || 0,
      SCAN_IN_PROGRESS: restoreData.orders_info.scan_in_progress_count || 0,
      SCAN_COMPLETED: restoreData.orders_info.scan_completed_count || 0,
      RECOVERY_IN_PROGRESS:
        restoreData.orders_info.recovery_in_progress_count || 0,
      POST_WAITING: restoreData.orders_info.post_waiting_count || 0,
    }


    // 완료 상세 카운트 - API 응답값 사용
    const completedDetail: Record<string, number> = {
      FILE_COMPLETED: 0, // API에서 제공하지 않으므로 계산 필요
      DELIVERY_COMPLETED: 0, // API에서 제공하지 않으므로 계산 필요
      CANCEL: restoreData.orders_info.cancel_count || 0,
    }

    // ALL_COMPLETED 주문들을 파일/택배 완료로 분류 (여전히 계산 필요)
    const allCompletedOrders = (restoreData.orders ?? []).filter(
      (order: OrderOverView) => order.order_status === 'ALL_COMPLETED'

    )

    const fileCompletedCount = allCompletedOrders.filter(
      (order: OrderOverView) => !order.has_recovery_option
    ).length

    const deliveryCompletedCount = allCompletedOrders.filter(
      (order: OrderOverView) => order.has_recovery_option
    ).length

    completedDetail.FILE_COMPLETED = fileCompletedCount
    completedDetail.DELIVERY_COMPLETED = deliveryCompletedCount

    return {
      total: totalCount,
      inProgress: inProgressCount,
      completed: completedCount,
      inProgressDetail,
      completedDetail,
    }
  }

  // API 응답 데이터로부터 상태별 개수 계산 (data 선언 이후로 이동)

  // 필터링된 주문 목록
  const getFilteredOrders = (restoreData?: {
    orders?: OrderOverView[]
    page_info?: {
      total_page?: number
      total_item?: number
      current_page?: number
    }
  }) => {
    if (!restoreData?.orders) return []

    let filteredOrders: OrderOverView[] =
      restoreData.orders as unknown as OrderOverView[]

    // 상태별 필터링 (기존 로직)
    switch (orderStatusFilter) {
      case 'inProgress':
        filteredOrders = filteredOrders.filter((order: OrderOverView) =>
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
            (order: OrderOverView) => order.order_status === inProgressTab
          )
        }
        break
      case 'completed':
        filteredOrders = filteredOrders.filter((order: OrderOverView) =>
          ['ALL_COMPLETED', 'CANCEL'].includes(order.order_status)
        )
        // 완료 탭이 선택된 경우 해당 상태만 필터링
        if (completedTab) {
          if (completedTab === 'FILE_COMPLETED') {
            filteredOrders = filteredOrders.filter(
              (order: OrderOverView) =>
                order.order_status === 'ALL_COMPLETED' &&
                !order.has_recovery_option
            )
          } else if (completedTab === 'DELIVERY_COMPLETED') {
            filteredOrders = filteredOrders.filter(
              (order: OrderOverView) =>
                order.order_status === 'ALL_COMPLETED' &&
                order.has_recovery_option
            )
          } else if (completedTab === 'CANCEL') {
            filteredOrders = filteredOrders.filter(
              (order: OrderOverView) => order.order_status === 'CANCEL'
            )
          }
        }
        break
      default:
        // 전체는 필터링하지 않음
        break
    }

    // 주문 상태 필터링 (드롭다운 필터)
    if (selectedOrderStatus) {
      if (selectedOrderStatus === 'FILE_COMPLETED') {
        filteredOrders = filteredOrders.filter(
          (order: OrderOverView) =>
            order.order_status === 'ALL_COMPLETED' && !order.has_recovery_option
        )
      } else if (selectedOrderStatus === 'DELIVERY_COMPLETED') {
        filteredOrders = filteredOrders.filter(
          (order: OrderOverView) =>
            order.order_status === 'ALL_COMPLETED' && order.has_recovery_option
        )
      } else {
        filteredOrders = filteredOrders.filter(
          (order: OrderOverView) => order.order_status === selectedOrderStatus
        )
      }
    }

    // 원데이스캔 필터링
    if (oneDayScanFilter !== 'all') {
      filteredOrders = filteredOrders.filter((order: OrderOverView) => {
        if (oneDayScanFilter === 'true') return order.is_one_day_scan === true
        if (oneDayScanFilter === 'false') return order.is_one_day_scan === false
        return true
      })
    }

    // 복원여부 필터링
    if (recoveryFilter !== 'all') {
      filteredOrders = filteredOrders.filter((order: OrderOverView) => {
        if (recoveryFilter === 'true') return order.has_recovery_option === true
        if (recoveryFilter === 'false')
          return order.has_recovery_option === false
        return true
      })
    }

    // AS여부 필터링 (UI 필터)
    if (asFilter !== 'all') {
      filteredOrders = filteredOrders.filter((order: OrderOverView) => {
        if (asFilter === 'true') return order.is_as_in_progress === true
        if (asFilter === 'false') return order.is_as_in_progress === false
        return true
      })
    }

    // URL 파라미터로 받은 AS 진행중 필터링 (홈에서 tools 아이콘 클릭 시)
    if (finalSearchParams.isAsInProgress === true) {
      filteredOrders = filteredOrders.filter(
        (order: OrderOverView) => order.is_as_in_progress === true
      )
    }

    // 검색어 필터링
    if (searchParams.searchQuery && searchParams.searchType) {
      const query = searchParams.searchQuery.toLowerCase()
      switch (searchParams.searchType) {
        case 'order-number':
          filteredOrders = filteredOrders.filter((order: OrderOverView) =>
            order.order_number.toLowerCase().includes(query)
          )
          break
        case 'name':
          filteredOrders = filteredOrders.filter((order: OrderOverView) =>
            order.name.toLowerCase().includes(query)
          )
          break
        case 'document-name':
          filteredOrders = filteredOrders.filter((order: OrderOverView) =>
            order.documents.documents.some((doc: { name: string }) =>
              doc.name.toLowerCase().includes(query)
            )
          )
          break
        case 'tracking-number':
          filteredOrders = filteredOrders.filter(
            (order: OrderOverView) =>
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
            (order: OrderOverView) =>
              order.memo?.toLowerCase().includes(query) || false
          )
          break
        case 'all':
          filteredOrders = filteredOrders.filter(
            (order: OrderOverView) =>
              order.order_number.toLowerCase().includes(query) ||
              order.name.toLowerCase().includes(query) ||
              order.documents.documents.some((doc: { name: string }) =>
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
      filteredOrders = filteredOrders.filter((order: OrderOverView) => {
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

  // restoreOrder 계산은 데이터 훅 호출 이후로 이동

  // URL 파라미터 + 상태를 서버 파라미터로 매핑
  const finalSearchParams = {
    ...searchParams,
    // 전체/진행중/완료 상태에 따른 isInProgress 설정
    ...(orderStatusFilter === 'inProgress'
      ? { isInProgress: true }
      : orderStatusFilter === 'completed'
        ? { isInProgress: false }
        : {}), // 전체일 때는 isInProgress 속성을 추가하지 않음
    // 진행중 탭에서 특정 주문상태 선택 시 orderStatus 파라미터 추가
    ...(orderStatusFilter === 'inProgress' && inProgressTab
      ? { orderStatus: inProgressTab as OrderStatus }
      : {}),
    // 완료 탭에서 특정 주문상태 선택 시 orderStatus 파라미터 추가
    ...(orderStatusFilter === 'completed' && completedTab
      ? {
          orderStatus:
            completedTab === 'FILE_COMPLETED' ||
            completedTab === 'DELIVERY_COMPLETED'
              ? ('ALL_COMPLETED' as OrderStatus)
              : (completedTab as OrderStatus),
        }
      : {}),
    ...(oneDayScanFilter !== 'all' && {
      isOneDayScan: oneDayScanFilter === 'true',
    }),
    ...(recoveryFilter !== 'all' && {
      hasRecoveryOption: recoveryFilter === 'true',
    }),
    ...(asFilter !== 'all' && { isAsInProgress: asFilter === 'true' }),
    ...(customerId && { customerId }),
    ...(customerName && { name: customerName }),
    ...(isAsInProgress && { isAsInProgress: isAsInProgress === 'true' }),
  }

  const { data, isLoading } = useGetOrderOverviews(finalSearchParams)

  // 이전 카운트 데이터 저장 (깜빡임 방지용)
  const [previousCounts, setPreviousCounts] = useState<{
    total: number
    inProgress: number
    completed: number
    inProgressDetail: Record<string, number>
    completedDetail: Record<string, number>
  } | null>(null)

  // API 응답 데이터로부터 상태별 개수 계산
  const { total, inProgress, completed, inProgressDetail, completedDetail } =
    getStatusCounts(data?.data, isLoading, previousCounts)

  // 데이터 훅 이후에 계산 (데이터를 명시적으로 전달)
  const restoreOrder: OrderOverView[] = getFilteredOrders(data?.data)

  // 전체 필터링된 결과의 총 개수 (페이지당 보이는 개수와 무관)
  const totalCount = data?.data?.page_info?.total_item ?? 0

  useEffect(() => {
    if (!data?.data) return
    setPageInfo({
      total_page: data.data.page_info.total_page,
      total_item: data.data.page_info.total_item,
      current_page: data.data.page_info.current_page,
    })

    // 새로운 데이터가 로드되면 이전 카운트 업데이트
    if (data.data.orders_info) {
      setPreviousCounts({
        total: data.data.orders_info.overall_total_count || 0,
        inProgress: data.data.orders_info.overall_in_progress_count || 0,
        completed: data.data.orders_info.overall_completed_count || 0,
        inProgressDetail: {
          APPLY_COMPLETED: data.data.orders_info.apply_completed_count || 0,
          COMPANY_ARRIVED: data.data.orders_info.company_arrived_count || 0,
          PAYMENT_WAITING: data.data.orders_info.payment_waiting_count || 0,
          PAYMENT_COMPLETED: data.data.orders_info.payment_completed_count || 0,
          SCAN_IN_PROGRESS: data.data.orders_info.scan_in_progress_count || 0,
          SCAN_COMPLETED: data.data.orders_info.scan_completed_count || 0,
          RECOVERY_IN_PROGRESS:
            data.data.orders_info.recovery_in_progress_count || 0,
          POST_WAITING: data.data.orders_info.post_waiting_count || 0,
        },
        completedDetail: {
          FILE_COMPLETED: (() => {
            const allCompletedOrders = (data.data.orders ?? []).filter(
              (order: OrderOverView) => order.order_status === 'ALL_COMPLETED'
            )
            return allCompletedOrders.filter(
              (order: OrderOverView) => !order.has_recovery_option
            ).length
          })(),
          DELIVERY_COMPLETED: (() => {
            const allCompletedOrders = (data.data.orders ?? []).filter(
              (order: OrderOverView) => order.order_status === 'ALL_COMPLETED'
            )
            return allCompletedOrders.filter(
              (order: OrderOverView) => order.has_recovery_option
            ).length
          })(),
          CANCEL: data.data.orders_info.cancel_count || 0,
        },
      })
    }
  }, [data])

  useEffect(() => {
    return () => {
      reset()
    }
  }, [reset])

  // 주문 상태 드롭다운 핸들러
  const handleStatusChange = (status: string) => {
    setSelectedOrderStatus(status)
    // 필터 선택 시 자동으로 적용됨 (getFilteredOrders에서 처리)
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
              // 즉시 쿼리 무효화로 최신 데이터 반영
              queryClient.invalidateQueries({ queryKey: orderKeys.all })
              queryClient.invalidateQueries({ queryKey: ['customers'] })
              queryClient.invalidateQueries({ queryKey: ['statistics'] })

              // 윈도우 환경에서도 즉시 반영되도록 강제 리페치
              queryClient.refetchQueries({ queryKey: orderKeys.all })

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
              // 즉시 쿼리 무효화로 최신 데이터 반영
              queryClient.invalidateQueries({ queryKey: orderKeys.all })
              queryClient.invalidateQueries({ queryKey: ['customers'] })
              queryClient.invalidateQueries({ queryKey: ['statistics'] })

              // 윈도우 환경에서도 즉시 반영되도록 강제 리페치
              queryClient.refetchQueries({ queryKey: orderKeys.all })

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
              .then((response) => {
                // API 응답 확인
                if (response && response.success) {
                  // order 도메인 쿼리들 (계층적 무효화)
                  queryClient.invalidateQueries({ queryKey: orderKeys.all })
                  // 다른 도메인 쿼리들 (개별 무효화)
                  queryClient.invalidateQueries({ queryKey: ['customers'] })
                  queryClient.invalidateQueries({ queryKey: ['statistics'] })
                  alert('운송장 번호가 성공적으로 등록되었습니다.')
                } else {
                  // API에서 에러 응답을 받은 경우
                  const errorMessage =
                    response?.error?.message ||
                    '운송장 번호 등록에 실패했습니다.'
                  alert(`운송장 번호 등록 실패: ${errorMessage}`)
                }
              })
              .catch((error) => {
                console.error('운송장 번호 등록 실패:', error)
                // 네트워크 에러 또는 기타 에러
                let errorMessage = '운송장 번호 등록에 실패했습니다.'

                if (error?.response?.status === 400) {
                  errorMessage =
                    '잘못된 요청 파라미터입니다. 엑셀 파일 형식을 확인해주세요.'
                } else if (error?.response?.status === 403) {
                  errorMessage = '접근 권한이 없습니다.'
                } else if (error?.response?.status === 500) {
                  errorMessage =
                    '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.'
                }

                alert(errorMessage)
              })
          }
        }}
      />
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col">
      {/* 주문 상태 필터 및 검색/필터/사이즈 드롭다운 */}
      <div className="flex flex-col gap-4 rounded-md bg-white p-4">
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
              <span className="text-sm font-medium">전체 {total}</span>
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
            {/* 필터가 열려있을 때 추가 필터들 표시 */}
            {isFilterOpen && (
              <>
                <Dropdown
                  options={ONE_DAY_SCAN_OPTIONS}
                  onChange={(value) => {
                    setOneDayScanFilter(value as string)
                  }}
                  value={oneDayScanFilter}
                  placeholder="원데이스캔"
                  variant={oneDayScanFilter !== 'all' ? 'secondary' : 'default'}
                />
                <Dropdown
                  options={RECOVERY_OPTIONS}
                  onChange={(value) => {
                    setRecoveryFilter(value as string)
                  }}
                  value={recoveryFilter}
                  placeholder="복원 여부"
                  variant={recoveryFilter !== 'all' ? 'secondary' : 'default'}
                />
                <Dropdown
                  options={AS_OPTIONS}
                  onChange={(value) => {
                    setAsFilter(value as string)
                  }}
                  value={asFilter}
                  placeholder="AS 여부"
                  variant={asFilter !== 'all' ? 'secondary' : 'default'}
                />
              </>
            )}
            <FilterButton
              isFilterOpen={isFilterOpen}
              onClick={() => {
                const newIsFilterOpen = !isFilterOpen
                if (!newIsFilterOpen) {
                  setOneDayScanFilter('all')
                  setRecoveryFilter('all')
                  setAsFilter('all')
                }
                setIsFilterOpen(newIsFilterOpen)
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
