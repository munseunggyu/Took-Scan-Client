'use client'

import { DashBox } from '@/app/(afterLogin)/_components/Home/DashBox'
import type { LayoutProps } from '@/types'
import { Icon, Tag } from '@tookscan/components'
import { AnalysisTable, DatePicker, DonutChart } from './'
import { AdminSearchBar } from '@/components/AdminSearchBar'
import { useForm, FormProvider } from 'react-hook-form'

const Page = ({ children }: LayoutProps) => {
  return <div className="flex flex-1 flex-col gap-6">{children}</div>
}

export const Statics = () => {
  // 임시 데이터 - 실제로는 API에서 가져와야 함 (이미지 기준)
  const mockDonutData = {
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
  }

  const methods = useForm()

  return (
    <div className="flex w-full flex-col gap-5 rounded-xl bg-white p-5">
      <div className="flex w-full flex-row items-center justify-between mb-2">
        <div className="text-2xl font-bold text-gray-900">기간별 분석</div>
        <div className="flex-1 flex justify-end">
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
        {/* 테이블 */}
        <div className="flex-1 bg-white rounded-xl p-4 shadow-sm">
          <AnalysisTable />
        </div>
        {/* 도넛 차트 및 퍼널/통계 */}
        <div className="flex-1 flex flex-col items-center justify-center bg-white rounded-xl p-4 shadow-sm">
          <DonutChart data={mockDonutData} />
        </div>
      </div>
    </div>
  )
}
