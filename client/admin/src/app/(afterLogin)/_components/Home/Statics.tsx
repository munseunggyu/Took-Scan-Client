'use client'

import { DashBox } from '@/app/(afterLogin)/_components/Home/DashBox'
import type { LayoutProps } from '@/types'
import { Icon, Tag } from '@tookscan/components'
import { AnalysisTable, DatePicker, DonutChart } from './'
import { AdminSearchBar } from '@/components/AdminSearchBar'
import { useForm, FormProvider } from 'react-hook-form'
import { useState } from 'react'

const Page = ({ children }: LayoutProps) => {
  return <div className="flex flex-1 flex-col gap-6">{children}</div>
}

// Mock 데이터 타입 정의
interface MonthlyStats {
  month: string
  pageViews: number
  visitors: number
  registeredMembers: number
  applicationCompleted: { count: number; books: number }
  companyArrived: { count: number; books: number }
  workCompleted: { count: number; books: number }
}

export const Statics = () => {
  // Mock 데이터 - 실제로는 API에서 가져와야 함
  const mockTableData: MonthlyStats[] = [
    {
      month: '2025.07',
      pageViews: 82,
      visitors: 310,
      registeredMembers: 188,
      applicationCompleted: { count: 103, books: 2050 },
      companyArrived: { count: 91, books: 1830 },
      workCompleted: { count: 52, books: 790 },
    },
    {
      month: '2025.06',
      pageViews: 82,
      visitors: 310,
      registeredMembers: 188,
      applicationCompleted: { count: 103, books: 2050 },
      companyArrived: { count: 91, books: 1830 },
      workCompleted: { count: 52, books: 790 },
    },
    {
      month: '2025.05',
      pageViews: 82,
      visitors: 310,
      registeredMembers: 188,
      applicationCompleted: { count: 103, books: 2050 },
      companyArrived: { count: 91, books: 1830 },
      workCompleted: { count: 52, books: 790 },
    },
    {
      month: '2025.04',
      pageViews: 82,
      visitors: 310,
      registeredMembers: 188,
      applicationCompleted: { count: 103, books: 2050 },
      companyArrived: { count: 91, books: 1830 },
      workCompleted: { count: 52, books: 790 },
    },
    {
      month: '2025.03',
      pageViews: 82,
      visitors: 310,
      registeredMembers: 188,
      applicationCompleted: { count: 103, books: 2050 },
      companyArrived: { count: 91, books: 1830 },
      workCompleted: { count: 52, books: 790 },
    },
    {
      month: '2025.02',
      pageViews: 82,
      visitors: 310,
      registeredMembers: 188,
      applicationCompleted: { count: 103, books: 2050 },
      companyArrived: { count: 91, books: 1830 },
      workCompleted: { count: 52, books: 790 },
    },
  ]

  // 임시 데이터 - 실제로는 API에서 가져와야 함 (이미지 기준)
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
              startDate={null}
              endDate={null}
              initialValues={{
                searchType: '',
                searchQuery: '',
                startDate: null,
                endDate: null,
              }}
              variant="inline"
            />
          </FormProvider>
        </div>
      </div>
      <div className="flex w-full flex-col gap-8 xl:flex-row">
        {/* 통계 테이블 */}
        <div className="s flex-1 bg-white p-4">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="btn2 text-text-normal px-4 py-3 text-left font-medium">
                    해당 월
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
                {mockTableData.map((row, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="btn2 px-4 py-3 text-left text-gray-900">
                      {row.month}
                    </td>
                    <td className="btn2 text-blue-primary px-4 py-3 text-center">
                      {row.pageViews}
                    </td>
                    <td className="btn2 text-blue-primary px-4 py-3 text-center">
                      {row.visitors}
                    </td>
                    <td className="btn2 px-4 py-3 text-center text-gray-900">
                      {row.registeredMembers}
                    </td>
                    <td className="btn2 px-4 py-3 text-center text-gray-900">
                      {row.applicationCompleted.count}건 (
                      {row.applicationCompleted.books.toLocaleString()}권)
                    </td>
                    <td className="btn2 px-4 py-3 text-center text-gray-900">
                      {row.companyArrived.count}건 (
                      {row.companyArrived.books.toLocaleString()}권)
                    </td>
                    <td className="btn2 px-4 py-3 text-center text-gray-900">
                      {row.workCompleted.count}건 (
                      {row.workCompleted.books.toLocaleString()}권)
                    </td>
                  </tr>
                ))}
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
