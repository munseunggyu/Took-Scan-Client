'use client'

import { useState } from 'react'
import { Checkbox } from '@tookscan/components'

interface FunnelOptionData {
  count: number
  books: number
  pages: number
  avgPages: number
  avgPrice: number
}

interface DonutChartDataByCriterion {
  spring: FunnelOptionData
  loose: FunnelOptionData
  none: FunnelOptionData
  total: number // 기준별 총 주문 건수
}

interface DonutChartProps {
  data: {
    applyCompleted: DonutChartDataByCriterion
    companyArrived: DonutChartDataByCriterion
    allCompleted: DonutChartDataByCriterion
  }
  selectedCriterion?: 'applied' | 'arrived' | 'completed'
  onCriterionChange?: (criterion: 'applied' | 'arrived' | 'completed') => void
}

const CRITERIA = [
  { key: 'applied', label: '신청 완료', dataKey: 'applyCompleted' },
  { key: 'arrived', label: '업체 도착', dataKey: 'companyArrived' },
  { key: 'completed', label: '작업 완료', dataKey: 'allCompleted' },
] as const

type CriterionKey = (typeof CRITERIA)[number]['key']

export const DonutChart = ({
  data,
  selectedCriterion = 'completed',
  onCriterionChange,
}: DonutChartProps) => {
  const selectedCriterionData = CRITERIA.find(
    (c) => c.key === selectedCriterion
  )
  const dataKey = selectedCriterionData?.dataKey as keyof typeof data
  const criterionData = data[dataKey] ?? {
    spring: { count: 0, books: 0, pages: 0, avgPages: 0, avgPrice: 0 },
    loose: { count: 0, books: 0, pages: 0, avgPages: 0, avgPrice: 0 },
    none: { count: 0, books: 0, pages: 0, avgPages: 0, avgPrice: 0 },
    total: 0,
  }
  const totalCount = criterionData.total
  const springPercentage =
    totalCount > 0 ? (criterionData.spring.count / totalCount) * 100 : 0
  const loosePercentage =
    totalCount > 0 ? (criterionData.loose.count / totalCount) * 100 : 0
  const nonePercentage =
    totalCount > 0 ? (criterionData.none.count / totalCount) * 100 : 0

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start gap-8">
        {/* 도넛 차트 */}
        <div className="relative flex-shrink-0">
          <div className="relative h-52 w-52">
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
                stroke="#5EE9B5"
                strokeWidth="16"
                strokeDasharray={`${springPercentage * 2.51} ${100 * 2.51}`}
                strokeDashoffset="0"
              />
              {/* 받지 않음 (주황색) */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#FF6900"
                strokeWidth="16"
                strokeDasharray={`${nonePercentage * 2.51} ${100 * 2.51}`}
                strokeDashoffset={`-${springPercentage * 2.51}`}
              />
              {/* 낱장 (노란색) */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#FE9A00"
                strokeWidth="16"
                strokeDasharray={`${loosePercentage * 2.51} ${100 * 2.51}`}
                strokeDashoffset={`-${(springPercentage + nonePercentage) * 2.51}`}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="body2 text-text-normal">Total</div>
                <div className="h2 text-text-normal">{totalCount}권</div>
              </div>
            </div>
          </div>
        </div>

        {/* 세부 데이터 */}
        <div className="flex flex-col gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#5EE9B5]"></div>
              <span className="h3 text-text-normal">
                스프링: {criterionData.spring.count}건
              </span>
            </div>
            <div className="caption1 text-text-alternative ml-6">
              <div>
                Total: {criterionData.spring.books}권 (
                {criterionData.spring.pages.toLocaleString()}페이지)
              </div>
              <div>
                1권 평균: {criterionData.spring.avgPages}p / ₩
                {criterionData.spring.avgPrice.toLocaleString()}원
              </div>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#FF6900]"></div>
              <span className="h3 text-text-normal">
                받지 않음: {criterionData.none.count}건
              </span>
            </div>
            <div className="caption1 text-text-alternative ml-6">
              <div>
                Total: {criterionData.none.books}권 (
                {criterionData.none.pages.toLocaleString()}페이지)
              </div>
              <div>
                1권 평균: {criterionData.none.avgPages}p / ₩
                {criterionData.none.avgPrice.toLocaleString()}원
              </div>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#FE9A00]"></div>
              <span className="h3 text-text-normal">
                낱장: {criterionData.loose.count}건
              </span>
            </div>
            <div className="caption1 text-text-alternative ml-6">
              <div>
                Total: {criterionData.loose.books}권 (
                {criterionData.loose.pages.toLocaleString()}페이지)
              </div>
              <div>
                1권 평균: {criterionData.loose.avgPages}p / ₩
                {criterionData.loose.avgPrice.toLocaleString()}원
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* 기준 전환 토글 (<Checkbox>, 도넛 아래) */}
      <div className="mt-6 flex items-start justify-start gap-6">
        {CRITERIA.map((c) => (
          <Checkbox
            key={c.key}
            checked={selectedCriterion === c.key}
            onChange={(e) => {
              if (e.target.checked && onCriterionChange) {
                onCriterionChange(c.key)
              }
            }}
          >
            <span className="btn1 select-none">{c.label}</span>
          </Checkbox>
        ))}
      </div>
    </div>
  )
}
