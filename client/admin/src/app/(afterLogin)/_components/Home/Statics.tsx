'use client'

import { DonutChart } from './'
import { AdminSearchBar } from '@/components/AdminSearchBar'
import { useForm, FormProvider } from 'react-hook-form'
import { useState } from 'react'
import {
  getAdminStatistics,
  type Statistic,
  type StatisticsApiResponse,
} from '@/api/orders/apis'
import { useQuery } from '@tanstack/react-query'
import dayjs from 'dayjs'

export const Statics = () => {
  const today = dayjs()

  const [startDate, setStartDate] = useState<string>('')
  const [endDate, setEndDate] = useState<string>('')
  const [error, setError] = useState<string>('')
  const [selectedCriterion, setSelectedCriterion] = useState<
    'applied' | 'arrived' | 'completed'
  >('applied')

  // 통계 데이터 fetch
  const { data, isLoading, refetch } = useQuery<StatisticsApiResponse>({
    queryKey: ['admin-statistics', startDate, endDate, selectedCriterion],
    queryFn: () => {
      const params: Record<string, string | boolean> = {
        ...(selectedCriterion === 'applied' && { isApplied: true }),
        ...(selectedCriterion === 'arrived' && { isArrived: true }),
        ...(selectedCriterion === 'completed' && { isCompleted: true }),
      }

      // 날짜가 있을 때만 파라미터에 추가
      if (startDate) {
        params.startYearMonth = dayjs(startDate).format('YYYY-MM')
      }
      if (endDate) {
        params.endYearMonth = dayjs(endDate).format('YYYY-MM')
      }

      return getAdminStatistics(params)
    },
    enabled: !error, // 날짜가 없어도 요청 가능하도록 수정
  })

  // 날짜 유효성 검사 함수
  const validateDates = (s: string | null, e: string | null): boolean => {
    setError('')
    // dayjs strict 포맷 검사
    if (s && !dayjs(s.trim(), 'YYYY.MM.DD', true).isValid()) {
      setError('OS오류 PU: 날짜 형식이 올바르지 않습니다. 형식: yyyy.mm.dd')
      return false
    }
    if (e && !dayjs(e.trim(), 'YYYY.MM.DD', true).isValid()) {
      setError('OS오류 PU: 날짜 형식이 올바르지 않습니다. 형식: yyyy.mm.dd')
      return false
    }
    // 미래 날짜 검사
    if (s && dayjs(s).isAfter(today, 'day')) {
      setError('OS오류 PU: 미래 날짜를 선택할 수 없습니다.')
      return false
    }
    if (e && dayjs(e).isAfter(today, 'day')) {
      setError('OS오류 PU: 미래 날짜를 선택할 수 없습니다.')
      return false
    }
    // 시작 > 종료 검사
    if (s && e && dayjs(s).isAfter(dayjs(e), 'day')) {
      setError('OS오류 PU: 시작일은 종료일보다 빠르거나 같아야 합니다.')
      return false
    }
    // 1년 초과 검사
    if (s && e && dayjs(e).diff(dayjs(s), 'year', true) > 1) {
      setError('OS오류 PU: 최근 1년 자료만 조회 가능합니다.')
      return false
    }
    return true
  }

  // AdminSearchBar에서 기간 변경 핸들러
  const handleSearch = ({
    startDate: s,
    endDate: e,
  }: {
    startDate: string | null
    endDate: string | null
  }) => {
    if (!validateDates(s, e)) return

    setStartDate(s || '')
    setEndDate(e || '')
    refetch()
  }

  // 빠른 필터 버튼 핸들러
  const handleQuickFilter = (
    filterType: 'all' | 'today' | '1month' | '3months' | '6months' | '1year'
  ) => {
    let newStartDate: string
    let newEndDate: string

    switch (filterType) {
      case 'all':
        newStartDate = dayjs().subtract(1, 'year').format('YYYY.MM.DD')
        newEndDate = today.format('YYYY.MM.DD')
        break
      case 'today':
        newStartDate = today.format('YYYY.MM.DD')
        newEndDate = today.format('YYYY.MM.DD')
        break
      case '1month':
        newStartDate = today.subtract(1, 'month').format('YYYY.MM.DD')
        newEndDate = today.format('YYYY.MM.DD')
        break
      case '3months':
        newStartDate = today.subtract(3, 'month').format('YYYY.MM.DD')
        newEndDate = today.format('YYYY.MM.DD')
        break
      case '6months':
        newStartDate = today.subtract(6, 'month').format('YYYY.MM.DD')
        newEndDate = today.format('YYYY.MM.DD')
        break
      case '1year':
        newStartDate = today.subtract(1, 'year').format('YYYY.MM.DD')
        newEndDate = today.format('YYYY.MM.DD')
        break
      default:
        return
    }

    if (validateDates(newStartDate, newEndDate)) {
      setStartDate(newStartDate)
      setEndDate(newEndDate)
      refetch()
    }
  }

  // 표 데이터 변환 (타입 안전)
  const stats: Statistic[] = data?.data?.statistics || []

  // 도넛 차트 데이터 생성 (API 데이터 기반)
  const generateDonutData = () => {
    if (!stats.length) {
      return {
        applyCompleted: {
          spring: { count: 0, books: 0, pages: 0, avgPages: 0, avgPrice: 0 },
          none: { count: 0, books: 0, pages: 0, avgPages: 0, avgPrice: 0 },
          loose: { count: 0, books: 0, pages: 0, avgPages: 0, avgPrice: 0 },
          total: 0,
        },
        companyArrived: {
          spring: { count: 0, books: 0, pages: 0, avgPages: 0, avgPrice: 0 },
          none: { count: 0, books: 0, pages: 0, avgPages: 0, avgPrice: 0 },
          loose: { count: 0, books: 0, pages: 0, avgPages: 0, avgPrice: 0 },
          total: 0,
        },
        allCompleted: {
          spring: { count: 0, books: 0, pages: 0, avgPages: 0, avgPrice: 0 },
          none: { count: 0, books: 0, pages: 0, avgPages: 0, avgPrice: 0 },
          loose: { count: 0, books: 0, pages: 0, avgPages: 0, avgPrice: 0 },
          total: 0,
        },
      }
    }

    // 통계 데이터 집계
    const totalStats = stats.reduce(
      (acc, stat) => ({
        applied_count: acc.applied_count + stat.applied_count,
        arrived_count: acc.arrived_count + stat.arrived_count,
        completed_count: acc.completed_count + stat.completed_count,
        spring_count: acc.spring_count + stat.spring_count,
        raw_count: acc.raw_count + stat.raw_count,
        discarded_count: acc.discarded_count + stat.discarded_count,
        // 평균값들도 집계
        spring_average_page_count:
          acc.spring_average_page_count + stat.spring_average_page_count,
        raw_average_page_count:
          acc.raw_average_page_count + stat.raw_average_page_count,
        discard_average_page_count:
          acc.discard_average_page_count + stat.discard_average_page_count,
        spring_average_document_price:
          acc.spring_average_document_price +
          stat.spring_average_document_price,
        raw_average_document_price:
          acc.raw_average_document_price + stat.raw_average_document_price,
        discard_average_document_price:
          acc.discard_average_document_price +
          stat.discard_average_document_price,
      }),
      {
        applied_count: 0,
        arrived_count: 0,
        completed_count: 0,
        spring_count: 0,
        raw_count: 0,
        discarded_count: 0,
        spring_average_page_count: 0,
        raw_average_page_count: 0,
        discard_average_page_count: 0,
        spring_average_document_price: 0,
        raw_average_document_price: 0,
        discard_average_document_price: 0,
      }
    )

    // 평균값 계산
    const statCount = stats.length
    const avgSpringPages =
      statCount > 0 ? totalStats.spring_average_page_count / statCount : 0
    const avgRawPages =
      statCount > 0 ? totalStats.raw_average_page_count / statCount : 0
    const avgDiscardPages =
      statCount > 0 ? totalStats.discard_average_page_count / statCount : 0
    const avgSpringPrice =
      statCount > 0 ? totalStats.spring_average_document_price / statCount : 0
    const avgRawPrice =
      statCount > 0 ? totalStats.raw_average_document_price / statCount : 0
    const avgDiscardPrice =
      statCount > 0 ? totalStats.discard_average_document_price / statCount : 0

    // 복원 옵션별 분할 (스프링, 낱장, 받지 않음)
    const springCount = totalStats.spring_count
    const rawCount = totalStats.raw_count
    const discardedCount = totalStats.discarded_count

    // 각 기준별 총 주문 수
    const appliedTotal = totalStats.applied_count
    const arrivedTotal = totalStats.arrived_count
    const completedTotal = totalStats.completed_count

    // 각 기준별 복원 옵션 분할
    const getOptionCounts = (total: number) => {
      if (total === 0) return { spring: 0, raw: 0, discarded: 0 }

      const totalRecoveryCount = springCount + rawCount + discardedCount
      if (totalRecoveryCount === 0) return { spring: 0, raw: 0, discarded: 0 }

      const springRatio = springCount / totalRecoveryCount
      const rawRatio = rawCount / totalRecoveryCount
      const discardedRatio = discardedCount / totalRecoveryCount

      return {
        spring: Math.round(springRatio * total),
        raw: Math.round(rawRatio * total),
        discarded: Math.round(discardedRatio * total),
      }
    }

    const appliedOptions = getOptionCounts(appliedTotal)
    const arrivedOptions = getOptionCounts(arrivedTotal)
    const completedOptions = getOptionCounts(completedTotal)

    return {
      applyCompleted: {
        spring: {
          count: appliedOptions.spring,
          books: appliedOptions.spring,
          pages: Math.round(appliedOptions.spring * avgSpringPages),
          avgPages: Math.round(avgSpringPages),
          avgPrice: Math.round(avgSpringPrice),
        },
        none: {
          count: appliedOptions.discarded,
          books: appliedOptions.discarded,
          pages: Math.round(appliedOptions.discarded * avgDiscardPages),
          avgPages: Math.round(avgDiscardPages),
          avgPrice: Math.round(avgDiscardPrice),
        },
        loose: {
          count: appliedOptions.raw,
          books: appliedOptions.raw,
          pages: Math.round(appliedOptions.raw * avgRawPages),
          avgPages: Math.round(avgRawPages),
          avgPrice: Math.round(avgRawPrice),
        },
        total: appliedTotal,
      },
      companyArrived: {
        spring: {
          count: arrivedOptions.spring,
          books: arrivedOptions.spring,
          pages: Math.round(arrivedOptions.spring * avgSpringPages),
          avgPages: Math.round(avgSpringPages),
          avgPrice: Math.round(avgSpringPrice),
        },
        none: {
          count: arrivedOptions.discarded,
          books: arrivedOptions.discarded,
          pages: Math.round(arrivedOptions.discarded * avgDiscardPages),
          avgPages: Math.round(avgDiscardPages),
          avgPrice: Math.round(avgDiscardPrice),
        },
        loose: {
          count: arrivedOptions.raw,
          books: arrivedOptions.raw,
          pages: Math.round(arrivedOptions.raw * avgRawPages),
          avgPages: Math.round(avgRawPages),
          avgPrice: Math.round(avgRawPrice),
        },
        total: arrivedTotal,
      },
      allCompleted: {
        spring: {
          count: completedOptions.spring,
          books: completedOptions.spring,
          pages: Math.round(completedOptions.spring * avgSpringPages),
          avgPages: Math.round(avgSpringPages),
          avgPrice: Math.round(avgSpringPrice),
        },
        none: {
          count: completedOptions.discarded,
          books: completedOptions.discarded,
          pages: Math.round(completedOptions.discarded * avgDiscardPages),
          avgPages: Math.round(avgDiscardPages),
          avgPrice: Math.round(avgDiscardPrice),
        },
        loose: {
          count: completedOptions.raw,
          books: completedOptions.raw,
          pages: Math.round(completedOptions.raw * avgRawPages),
          avgPages: Math.round(avgRawPages),
          avgPrice: Math.round(avgRawPrice),
        },
        total: completedTotal,
      },
    }
  }

  const donutData = generateDonutData()

  const methods = useForm()

  return (
    <div className="flex w-full flex-col gap-5 rounded-xl bg-white p-5">
      <div className="mb-2 flex w-full flex-row items-center justify-between">
        <div className="h2 p-3">기간별 분석</div>
        <div className="flex flex-1 flex-col items-end gap-2">
          {/* 빠른 필터 버튼 */}
          <div className="flex gap-2">
            <button
              onClick={() => handleQuickFilter('all')}
              className="rounded bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200"
            >
              전체
            </button>
            <button
              onClick={() => handleQuickFilter('today')}
              className="rounded bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200"
            >
              오늘
            </button>
            <button
              onClick={() => handleQuickFilter('1month')}
              className="rounded bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200"
            >
              1개월
            </button>
            <button
              onClick={() => handleQuickFilter('3months')}
              className="rounded bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200"
            >
              3개월
            </button>
            <button
              onClick={() => handleQuickFilter('6months')}
              className="rounded bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200"
            >
              6개월
            </button>
            <button
              onClick={() => handleQuickFilter('1year')}
              className="rounded bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200"
            >
              1년
            </button>
          </div>
          <FormProvider {...methods}>
            <AdminSearchBar
              options={[]}
              searchType=""
              searchQuery=""
              startDate={startDate}
              endDate={endDate}
              variant="inline"
              onSearch={handleSearch}
              onReset={() => {
                setStartDate('')
                setEndDate('')
                setError('')
                refetch()
              }}
            />
          </FormProvider>
        </div>
      </div>
      {error && (
        <div className="mb-2 text-sm font-semibold text-red-500">{error}</div>
      )}
      <div className="flex w-full flex-col gap-8 xl:flex-row">
        {/* 통계 테이블 */}
        <div className="s flex-1 bg-white p-4">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="btn2 text-text-normal px-4 py-3 text-left font-medium">
                    연월
                  </th>
                  <th className="btn2 text-text-normal px-4 py-3 text-center font-medium">
                    페이지뷰
                  </th>
                  <th className="btn2 text-text-normal px-4 py-3 text-center font-medium">
                    방문자
                  </th>
                  <th className="btn2 text-text-normal px-4 py-3 text-center font-medium">
                    가입 회원
                  </th>
                  <th className="btn2 text-text-normal px-4 py-3 text-center font-medium">
                    신청 완료
                  </th>
                  <th className="btn2 text-text-normal px-4 py-3 text-center font-medium">
                    업체 도착
                  </th>
                  <th className="btn2 text-text-normal px-4 py-3 text-center font-medium">
                    작업 완료
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center">
                      Loading...
                    </td>
                  </tr>
                ) : stats.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center">
                      데이터가 없습니다.
                    </td>
                  </tr>
                ) : (
                  stats.map((row: Statistic, index: number) => (
                    <tr key={index} className="border-b border-gray-100">
                      <td className="btn2 px-4 py-3 text-left text-gray-900">
                        {row.year_month}
                      </td>
                      <td className="btn2 text-blue-primary px-4 py-3 text-center">
                        {row.page_view_count}
                      </td>
                      <td className="btn2 text-blue-primary px-4 py-3 text-center">
                        {row.visitant_count}
                      </td>
                      <td className="btn2 px-4 py-3 text-center text-gray-900">
                        {row.sign_up_count}
                      </td>
                      <td className="btn2 px-4 py-3 text-center text-gray-900">
                        {row.applied_count}
                      </td>
                      <td className="btn2 px-4 py-3 text-center text-gray-900">
                        {row.arrived_count}
                      </td>
                      <td className="btn2 px-4 py-3 text-center text-gray-900">
                        {row.completed_count}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* 파란색 세로선 */}
        <div className="bg-blue-pressed w-px"></div>

        {/* 도넛 차트 및 퍼널/통계 */}
        <div className="flex items-center justify-center bg-white">
          <DonutChart
            data={donutData}
            selectedCriterion={selectedCriterion}
            onCriterionChange={setSelectedCriterion}
          />
        </div>
      </div>
    </div>
  )
}
