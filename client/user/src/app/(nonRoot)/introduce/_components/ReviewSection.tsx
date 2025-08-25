'use client'

import { useState } from 'react'
import { SystemIcon1 } from '../../../(landing)/_assets/image/systemIcon1'
import { SystemIcon2 } from '../../../(landing)/_assets/image/systemIcon2'
import { SystemIcon3 } from '../../../(landing)/_assets/image/systemIcon3'
import { DevelopIcon1 } from '../../../(landing)/_assets/image/developIcon1'
import { DevelopIcon2 } from '../../../(landing)/_assets/image/developIcon2'
import { SystemIconPc1 } from '../_assets/SystemIconPc1'
import { SystemIconPc2 } from '../_assets/SystemIconPc2'
import { SystemIconPc3 } from '../_assets/SystemIconPc3'
import { DevelopIconPc1 } from '../../../(landing)/_assets/image/developIconPc1'
import { DevelopIconPc2 } from '../../../(landing)/_assets/image/developIconPc2'

type Tab = 'system' | 'development'

const SystemContent = () => (
  <div className="mt-4">
    <div className="flex flex-col items-center gap-3">
      {/* 방법 1: Next.js Image 컴포넌트 사용 */}
      <div className="w-full rounded-lg">
        <div className="lg:hidden">
          <SystemIcon1 />
        </div>
        <div className="hidden lg:block">
          <SystemIconPc1 />
        </div>
      </div>

      {/* 방법 2: SVG 파일 직접 import */}
      <div className="w-full rounded-lg">
        <div className="lg:hidden">
          <SystemIcon2 />
        </div>
        <div className="hidden lg:block">
          <SystemIconPc2 />
        </div>
      </div>

      {/* 방법 3: 외부 이미지 URL 사용 */}
      <div className="w-full rounded-lg">
        <div className="lg:hidden">
          <SystemIcon3 />
        </div>
        <div className="hidden lg:block">
          <SystemIconPc3 />
        </div>
      </div>
    </div>
  </div>
)

const DevelopmentContent = () => (
  <div className="mt-4">
    <div className="flex flex-col items-center gap-3">
      <div className="w-full rounded-lg">
        <div className="lg:hidden">
          <DevelopIcon1 />
        </div>
        <div className="hidden lg:block">
          <DevelopIconPc1 />
        </div>
      </div>

      <div className="w-full rounded-lg">
        <div className="lg:hidden">
          <DevelopIcon2 />
        </div>
        <div className="hidden lg:block">
          <DevelopIconPc2 />
        </div>
      </div>
    </div>
  </div>
)

export function ReviewSection() {
  const [activeTab, setActiveTab] = useState<Tab>('system')

  return (
    <section className="flex w-full justify-center bg-[#B5D5FF] px-[2.5rem] py-14 lg:rounded-xl">
      <div className="lg:w-full">
        <div className="flex flex-col items-center justify-center">
          <div className="mb-3 inline-block px-2">
            <p className="caption1 lg:btn1 text-[#416AD7]">
              오직 툭스캔에서만 가능한 경험
            </p>
          </div>

          <div className="mb-8 text-[1.75rem] font-bold lg:text-[2.235rem]">
            툭스캔은 다릅니다
          </div>
        </div>

        <div className="mb-12 flex w-full gap-3">
          <button
            onClick={() => setActiveTab('system')}
            className={`btn2 lg:btn1 w-full rounded-full px-4 py-2 transition-all duration-300 ${activeTab === 'system' ? 'bg-blue-primary text-white' : 'border-blue-primary text-blue-primary border bg-white'}`}
          >
            스캔 시스템
          </button>
          <button
            onClick={() => setActiveTab('development')}
            className={`btn2 lg:btn1 w-full rounded-full px-4 py-2 transition-all duration-300 ${activeTab === 'development' ? 'bg-blue-primary text-white' : 'border-blue-primary text-blue-primary border bg-white'}`}
          >
            법률 시스템
          </button>
        </div>

        <div>
          {activeTab === 'system' ? <SystemContent /> : <DevelopmentContent />}
        </div>
      </div>
    </section>
  )
}
