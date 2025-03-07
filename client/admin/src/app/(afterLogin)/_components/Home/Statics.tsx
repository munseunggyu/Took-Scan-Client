'use server'

import { DashBox } from '@/app/(afterLogin)/_components/Home/DashBox'
import type { LayoutProps } from '@/types'
import { Icon, Tag } from '@tookscan/components'
import { AnalysisTable, DatePicker, VisitChart } from './'

const Page = ({ children }: LayoutProps) => {
  return <div className="flex flex-1 flex-col gap-6">{children}</div>
}

export const Statics = async () => {
  return (
    <DashBox title="통계">
      <div className="flex w-full flex-col gap-12 xl:flex-row">
        <Page>
          <div>
            <Tag
              type="default"
              size="md"
              variant="secondary"
              className="flex items-center justify-center font-bold"
            >
              <Icon id="binocular" width={26} height={26} /> 방문자
            </Tag>
            <VisitChart />
          </div>
        </Page>
        <Page>
          <div className="flex w-full flex-row items-center justify-between">
            <Tag
              type="default"
              size="md"
              variant="secondary"
              className="flex items-center justify-center font-bold"
            >
              <Icon id="chart-bar1" width={26} height={26} /> 분석
            </Tag>
            <DatePicker />
          </div>
          <AnalysisTable />
        </Page>
      </div>
    </DashBox>
  )
}
