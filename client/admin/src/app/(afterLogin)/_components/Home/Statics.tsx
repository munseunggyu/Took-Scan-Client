'use client'

import { DashBox } from '@/app/(afterLogin)/_components/Home/DashBox'
import type { LayoutProps } from '@/types'
import { Icon, Tag } from '@tookscan/components'
import { AnalysisTable, DatePicker, DonutChart } from './'
import { AdminSearchBar } from '@/components/AdminSearchBar'
import { useForm, FormProvider } from 'react-hook-form'
import { useState } from 'react'
import { getAdminStatistics } from '@/api/orders/apis'
import { useQuery } from '@tanstack/react-query'
import dayjs from 'dayjs'

// 타입 선언
interface Statistic {
  year_month: string
  page_view_count: number
  visitant_count: number
  sign_up_count: number
  order_count: number
  sales: number
}

interface StatisticsApiResponse {
  data?: {
    statistics?: Statistic[]
  }
}

const Page = ({ children }: LayoutProps) => {
  return <div className="flex flex-1 flex-col gap-6">{children}</div>
}

export const Statics = () => {
  // 기본 조회 기간: 최근 6개월
  const today = dayjs()
  const defaultStart = today.subtract(5, 'month').startOf('month')
  const defaultEnd = today.endOf('month')

  const [startDate, setStartDate] = useState<string>(
    defaultStart.format('YYYY.MM.DD')
  )
  const [endDate, setEndDate] = useState<string>(
    defaultEnd.format('YYYY.MM.DD')
  )
  const [error, setError] = useState<string>('')

  // 통계 데이터 fetch
  const { data, isLoading, refetch } = useQuery<StatisticsApiResponse>({
    queryKey: ['admin-statistics', startDate, endDate],
    queryFn: () =>
      getAdminStatistics({
        startYearMonth: dayjs(startDate).format('YYYY.MM'),
        endYearMonth: dayjs(endDate).format('YYYY.MM'),
      }),
    enabled: !!startDate && !!endDate && !error,
  })

  // AdminSearchBar에서 기간 변경 핸들러
  const handleSearch = ({ startDate: s, endDate: e }: any) => {
    setError('')
    // 날짜 형식 검사
    if (s && !/^\d{4}\.\d{2}\.\d{2}$/.test(s)) {
      setError('OS오류 PU: 날짜 형식이 올바르지 않습니다. 형식: yyyy.mm.dd')
      return
    }
    if (e && !/^\d{4}\.\d{2}\.\d{2}$/.test(e)) {
      setError('OS오류 PU: 날짜 형식이 올바르지 않습니다. 형식: yyyy.mm.dd')
      return
    }
    // 미래 날짜 검사
    if (s && dayjs(s).isAfter(today, 'day')) {
      setError('OS오류 PU: 미래 날짜를 선택할 수 없습니다.')
      return
    }
    if (e && dayjs(e).isAfter(today, 'day')) {
      setError('OS오류 PU: 미래 날짜를 선택할 수 없습니다.')
      return
    }
    // 시작 > 종료 검사
    if (s && e && dayjs(s).isAfter(dayjs(e), 'day')) {
      setError('OS오류 PU: 시작일은 종료일보다 빠르거나 같아야 합니다.')
      return
    }
    // 1년 초과 검사
    if (s && e && dayjs(e).diff(dayjs(s), 'year', true) > 1) {
      setError('OS오류 PU: 최근 1년 자료만 조회 가능합니다.')
      return
    }
    setStartDate(s || defaultStart.format('YYYY.MM.DD'))
    setEndDate(e || defaultEnd.format('YYYY.MM.DD'))
    refetch()
  }

  // 표 데이터 변환 (타입 안전)
  const stats: Statistic[] = Array.isArray(data?.data?.statistics)
    ? data.data.statistics!
    : []

  // Mock 데이터 - 실제로는 API에서 가져와야 함 (이미지 기준)
  const mockDonutData = {
    applyCompleted: {
      spring: {
        count: 144, // 60% of 240
        books: 360,
        pages: 182254000,
        avgPages: 506,
        avgPrice: 5000,
      },
      none: {
        count: 72, // 30% of 240
        books: 100,
        pages: 25211000,
        avgPages: 252,
        avgPrice: 3000,
      },
      loose: {
        count: 24, // 10% of 240
        books: 24,
        pages: 15211000,
        avgPages: 633,
        avgPrice: 5000,
      },
      total: 240,
    },
    companyArrived: {
      spring: {
        count: 120,
        books: 300,
        pages: 150000000,
        avgPages: 500,
        avgPrice: 5000,
      },
      none: {
        count: 60,
        books: 80,
        pages: 20000000,
        avgPages: 250,
        avgPrice: 3000,
      },
      loose: {
        count: 20,
        books: 20,
        pages: 12000000,
        avgPages: 600,
        avgPrice: 5000,
      },
      total: 200,
    },
    allCompleted: {
      spring: {
        count: 100,
        books: 250,
        pages: 125000000,
        avgPages: 500,
        avgPrice: 5000,
      },
      none: {
        count: 50,
        books: 70,
        pages: 17500000,
        avgPages: 250,
        avgPrice: 3000,
      },
      loose: {
        count: 15,
        books: 15,
        pages: 9000000,
        avgPages: 600,
        avgPrice: 5000,
      },
      total: 165,
    },
  }

  const methods = useForm()

  return (
    <div className="flex w-full flex-col gap-5 rounded-xl bg-white p-5">
      <div className="mb-2 flex w-full flex-row items-center justify-between">
        <div className="h2 p-3">기간별 분석</div>
        <div className="flex flex-1 justify-end">
          <FormProvider {...methods}>
            <AdminSearchBar
              options={[]}
              searchType=""
              searchQuery=""
              startDate={startDate}
              endDate={endDate}
              initialValues={{
                searchType: '',
                searchQuery: '',
                startDate,
                endDate,
              }}
              variant="inline"
              onSearch={handleSearch}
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
                        {row.order_count}
                      </td>
                      <td className="btn2 px-4 py-3 text-center text-gray-900">
                        -
                      </td>
                      <td className="btn2 px-4 py-3 text-center text-gray-900">
                        -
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
          <DonutChart data={mockDonutData} />
        </div>
      </div>
    </div>
  )
}
