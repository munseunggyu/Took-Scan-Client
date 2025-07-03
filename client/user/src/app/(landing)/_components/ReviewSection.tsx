'use client'

import Image from 'next/image'
import { useState } from 'react'

import { System1Icon } from '../../(nonRoot)/introduce/_assets/images/System1Icon'
import { System2Icon } from '../../(nonRoot)/introduce/_assets/images/System2Icon'
import { System3Icon } from '../../(nonRoot)/introduce/_assets/images/System3Icon'
import { Develop1Icon } from '@/app/(nonRoot)/introduce/_assets/images/Develop1Icon'
import { Develop2Icon } from '@/app/(nonRoot)/introduce/_assets/images/Develop2Icon'
type Tab = 'system' | 'development'

const SystemContent = () => (
  <div className="mt-4">
    <div className="flex flex-col items-center gap-3">
      <System1Icon />

      <System2Icon />

      <System3Icon />
    </div>
  </div>
)

const DevelopmentContent = () => (
  <div className="mt-4">
    <div className="flex flex-col items-center gap-3">
      <Develop1Icon />
      <Develop2Icon />
    </div>
  </div>
)

export default function ReviewSection() {
  const [activeTab, setActiveTab] = useState<Tab>('system')

  return (
    <section className="flex w-full justify-center bg-[#DBE9FF] px-6 py-14">
      <div>
        <div className="flex flex-col items-center justify-center">
          <div className="bg-blue-primary mb-4 inline-block rounded-full px-2 py-1">
            <p className="caption1 text-white">다른 업체는 지원하지 않아요!</p>
          </div>
          <div className="caption1 text-blue-primary">
            비대면 스캔이어도
            <br />
          </div>
          <div className="title2 text-blue-primary mb-3">툭스캔은 달라요</div>
        </div>

        <div className="mb-12 flex w-full justify-center gap-3">
          <button
            onClick={() => setActiveTab('system')}
            className={`btn2 rounded-full px-4 py-2 transition-all duration-300 ${activeTab === 'system' ? 'bg-blue-primary text-white' : 'border-blue-primary text-blue-primary border bg-white'}`}
          >
            자체 시스템
          </button>
          <button
            onClick={() => setActiveTab('development')}
            className={`btn2 rounded-full px-4 py-2 transition-all duration-300 ${activeTab === 'development' ? 'bg-blue-primary text-white' : 'border-blue-primary text-blue-primary border bg-white'}`}
          >
            꾸준한 개발
          </button>
        </div>

        <div>
          {activeTab === 'system' ? <SystemContent /> : <DevelopmentContent />}
        </div>
      </div>
    </section>
  )
}
