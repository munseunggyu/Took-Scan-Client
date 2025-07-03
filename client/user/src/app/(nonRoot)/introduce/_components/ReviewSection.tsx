'use client'

import Image from 'next/image'
import { useState } from 'react'
import System1 from '../_assets/images/system1.svg'
import System2 from '../_assets/images/system2.svg'
import System3 from '../_assets/images/system3.svg'
import Develop1Icon from '../_assets/icons/develop1.svg'
import Develop2Icon from '../_assets/icons/develop2.svg'
import { System1Icon } from '../_assets/images/System1Icon'
import { System2Icon } from '../_assets/images/System2Icon'
import { System3Icon } from '../_assets/images/System3Icon'

type Tab = 'system' | 'development'

const SystemContent = () => (
  <div className="mt-4">
    <div className="flex flex-col items-center gap-3 text-center md:flex-row md:gap-12 md:text-left">
      <System1Icon />
      <System2Icon />
      <System3Icon />
    </div>
  </div>
)

const DevelopmentContent = () => (
  <div className="mt-4">
    <div className="flex flex-col items-center gap-3 text-center md:flex-row md:gap-12 md:text-left">
      <Develop1Icon />
      <Develop2Icon />
    </div>
  </div>
)

export const ReviewSection = () => {
  const [activeTab, setActiveTab] = useState<Tab>('system')

  return (
    <section className="w-full bg-white px-6 py-8">
      <div>
        <div className="text-start">
          <div className="bg-blue-primary mb-4 inline-block rounded-full px-2 py-1">
            <p className="caption1 text-white">다른 업체는 지원하지 않아요!</p>
          </div>
          <h2 className="h2 text-gray-800">
            비대면 스캔이어도
            <br />
            툭스캔은 달라요
          </h2>
        </div>

        <div className="mt-8 flex justify-start gap-3">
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
