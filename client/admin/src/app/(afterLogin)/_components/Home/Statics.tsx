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
      // 날짜가 없으면 전체 기간으로 설정
      const defaultStartYearMonth = '2025-03'
      const defaultEndYearMonth = dayjs().format('YYYY-MM')

      const params = {
        startYearMonth: startDate
          ? dayjs(startDate).format('YYYY-MM')
          : defaultStartYearMonth,
        endYearMonth: endDate
          ? dayjs(endDate).format('YYYY-MM')
          : defaultEndYearMonth,
        ...(selectedCriterion === 'applied' && { isApplied: true }),
        ...(selectedCriterion === 'arrived' && { isArrived: true }),
        ...(selectedCriterion === 'completed' && { isCompleted: true }),
      }

      console.log('🚀 통계 API 요청 시작:', {
        startDate,
        endDate,
        selectedCriterion,
        params,
      })

      return getAdminStatistics(params)
    },
    enabled: !error, // 날짜가 없어도 요청 가능하도록 수정
  })

  // 디버깅용 로그
  console.log('🔍 Statics 컴포넌트 상태:', {
    startDate,
    endDate,
    selectedCriterion,
    error,
    enabled: !!startDate && !!endDate && !error,
    isLoading,
    hasData: !!data,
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
      }),
      {
        applied_count: 0,
        arrived_count: 0,
        completed_count: 0,
        spring_count: 0,
        raw_count: 0,
      }
    )

    // 복원 옵션별 분할 (스프링, 낱장, 받지 않음)
    const springCount = totalStats.spring_count
    const rawCount = totalStats.raw_count

    // 각 기준별 총 주문 수
    const appliedTotal = totalStats.applied_count
    const arrivedTotal = totalStats.arrived_count
    const completedTotal = totalStats.completed_count

    // 각 기준별 복원 옵션 분할
    const getOptionCounts = (total: number) => {
      if (total === 0) return { spring: 0, raw: 0, none: 0 }

      const springRatio = springCount / (springCount + rawCount) || 0
      const rawRatio = rawCount / (springCount + rawCount) || 0

      return {
        spring: Math.round(springRatio * total),
        raw: Math.round(rawRatio * total),
        none:
          total -
          Math.round(springRatio * total) -
          Math.round(rawRatio * total),
      }
    }

    const appliedOptions = getOptionCounts(appliedTotal)
    const arrivedOptions = getOptionCounts(arrivedTotal)
    const completedOptions = getOptionCounts(completedTotal)

    // 평균 페이지 수와 가격 계산 (예시 값)
    const avgPages = 500
    const avgPrice = 5000

    return {
      applyCompleted: {
        spring: {
          count: appliedOptions.spring,
          books: appliedOptions.spring,
          pages: appliedOptions.spring * avgPages,
          avgPages,
          avgPrice,
        },
        none: {
          count: appliedOptions.none,
          books: appliedOptions.none,
          pages: appliedOptions.none * avgPages,
          avgPages,
          avgPrice: 3000,
        },
        loose: {
          count: appliedOptions.raw,
          books: appliedOptions.raw,
          pages: appliedOptions.raw * avgPages,
          avgPages,
          avgPrice,
        },
        total: appliedTotal,
      },
      companyArrived: {
        spring: {
          count: arrivedOptions.spring,
          books: arrivedOptions.spring,
          pages: arrivedOptions.spring * avgPages,
          avgPages,
          avgPrice,
        },
        none: {
          count: arrivedOptions.none,
          books: arrivedOptions.none,
          pages: arrivedOptions.none * avgPages,
          avgPages,
          avgPrice: 3000,
        },
        loose: {
          count: arrivedOptions.raw,
          books: arrivedOptions.raw,
          pages: arrivedOptions.raw * avgPages,
          avgPages,
          avgPrice,
        },
        total: arrivedTotal,
      },
      allCompleted: {
        spring: {
          count: completedOptions.spring,
          books: completedOptions.spring,
          pages: completedOptions.spring * avgPages,
          avgPages,
          avgPrice,
        },
        none: {
          count: completedOptions.none,
          books: completedOptions.none,
          pages: completedOptions.none * avgPages,
          avgPages,
          avgPrice: 3000,
        },
        loose: {
          count: completedOptions.raw,
          books: completedOptions.raw,
          pages: completedOptions.raw * avgPages,
          avgPages,
          avgPrice,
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
