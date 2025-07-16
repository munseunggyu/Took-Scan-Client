'use client'

import { useState } from 'react'
import { Button } from '@tookscan/components'

interface DonutChartData {
  spring: {
    count: number
    books: number
    pages: number
    avgPages: number
    avgPrice: number
  }
  loose: {
    count: number
    books: number
    pages: number
    avgPages: number
    avgPrice: number
  }
  none: {
    count: number
    books: number
    pages: number
    avgPages: number
    avgPrice: number
  }
}

interface DonutChartProps {
  data: DonutChartData
}

export const DonutChart = ({ data }: DonutChartProps) => {
  const [selectedCriterion, setSelectedCriterion] = useState<
    '신청 완료' | '업체 도착' | '작업 완료'
  >('작업 완료')

  const totalCount = data.spring.count + data.loose.count + data.none.count

  const springPercentage =
    totalCount > 0 ? (data.spring.count / totalCount) * 100 : 0
  const loosePercentage =
    totalCount > 0 ? (data.loose.count / totalCount) * 100 : 0
  const nonePercentage =
    totalCount > 0 ? (data.none.count / totalCount) * 100 : 0

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800">통계 그래프</h3>
        <div className="flex gap-2">
          {(['신청 완료', '업체 도착', '작업 완료'] as const).map(
            (criterion) => (
              <button
                key={criterion}
                onClick={() => setSelectedCriterion(criterion)}
                className={`rounded px-3 py-1 text-sm font-medium transition-colors ${
                  selectedCriterion === criterion
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {criterion}
              </button>
            )
          )}
        </div>
      </div>

      <div className="flex items-start gap-8">
        {/* 도넛 차트 */}
        <div className="relative flex-shrink-0">
          <div className="relative h-48 w-48">
            <svg
              className="h-full w-full -rotate-90 transform"
              viewBox="0 0 100 100"
            >
              {/* 스프링 (녹색) */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#10B981"
                strokeWidth="8"
                strokeDasharray={`${springPercentage * 2.51} ${100 * 2.51}`}
                strokeDashoffset="0"
              />
              {/* 받지 않음 (주황색) */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="8"
                strokeDasharray={`${nonePercentage * 2.51} ${100 * 2.51}`}
                strokeDashoffset={`-${springPercentage * 2.51}`}
              />
              {/* 낱장 (노란색) */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#EAB308"
                strokeWidth="8"
                strokeDasharray={`${loosePercentage * 2.51} ${100 * 2.51}`}
                strokeDashoffset={`-${(springPercentage + nonePercentage) * 2.51}`}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">Total</div>
                <div className="text-blue-primary text-3xl font-bold">
                  {totalCount}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 세부 데이터 */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full bg-green-500"></div>
            <span className="font-medium">
              스프링 ({springPercentage.toFixed(0)}%)
            </span>
          </div>
          <div className="ml-6 text-sm text-gray-600">
            <div>
              Total: {data.spring.books}권 ({data.spring.pages.toLocaleString()}
              페이지)
            </div>
            <div>
              1권 평균: {data.spring.avgPages}p / ₩
              {data.spring.avgPrice.toLocaleString()}원
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full bg-orange-500"></div>
            <span className="font-medium">
              받지 않음 ({nonePercentage.toFixed(0)}%)
            </span>
          </div>
          <div className="ml-6 text-sm text-gray-600">
            <div>
              Total: {data.none.books}권 ({data.none.pages.toLocaleString()}
              페이지)
            </div>
            <div>
              1권 평균: {data.none.avgPages}p / ₩
              {data.none.avgPrice.toLocaleString()}원
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full bg-yellow-500"></div>
            <span className="font-medium">
              낱장 ({loosePercentage.toFixed(0)}%)
            </span>
          </div>
          <div className="ml-6 text-sm text-gray-600">
            <div>
              Total: {data.loose.books}권 ({data.loose.pages.toLocaleString()}
              페이지)
            </div>
            <div>
              1권 평균: {data.loose.avgPages}p / ₩
              {data.loose.avgPrice.toLocaleString()}원
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
