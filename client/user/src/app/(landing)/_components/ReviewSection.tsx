'use client'

import { useState } from 'react'
import Image from 'next/image'
import System1 from '../_assets/image/system1.svg'
import System2 from '../_assets/image/system2.svg'
import System3 from '../_assets/image/system3.svg'
import Develop1 from '../_assets/image/develop1.svg'
import Develop2 from '../_assets/image/develop2.svg'

type Tab = 'system' | 'development'

const SystemContent = () => (
  <div className="mt-4">
    <div className="flex flex-col items-center gap-3">
      {/* 방법 1: Next.js Image 컴포넌트 사용 */}
      <div className="w-full max-w-sm rounded-lg">
        <Image
          src={System1}
          alt="시스템 1"
          width={300}
          height={200}
          className="w-full rounded-lg"
        />
      </div>

      {/* 방법 2: SVG 파일 직접 import */}
      <div className="w-full max-w-sm rounded-lg">
        <Image
          src={System2}
          alt="시스템 2"
          width={300}
          height={200}
          className="w-full rounded-lg"
        />
      </div>

      {/* 방법 3: 외부 이미지 URL 사용 */}
      <div className="w-full max-w-sm rounded-lg">
        <Image
          src={System3}
          alt="시스템 3"
          width={300}
          height={200}
          className="w-full rounded-lg"
        />
      </div>
    </div>
  </div>
)

const DevelopmentContent = () => (
  <div className="mt-4">
    <div className="flex flex-col items-center gap-3">
      <div className="w-full max-w-sm rounded-lg">
        <Image
          src={Develop1}
          alt="시스템 2"
          width={300}
          height={200}
          className="w-full rounded-lg"
        />
      </div>

      <div className="w-full max-w-sm rounded-lg">
        <Image
          src={Develop2}
          alt="시스템 2"
          width={300}
          height={200}
          className="w-full rounded-lg"
        />
      </div>
    </div>
  </div>
)

export default function ReviewSection() {
  const [activeTab, setActiveTab] = useState<Tab>('system')

  return (
    <section className="flex w-full justify-center bg-[#B5D5FF] px-6 py-14">
      <div>
        <div className="flex flex-col items-center justify-center">
          <div className="mb-3 inline-block px-2">
            <p className="caption1 text-[#416AD7]">
              오직 툭스캔에서만 가능한 경험
            </p>
          </div>

          <div className="mb-8 text-[1.75rem] font-bold">툭스캔은 다릅니다</div>
        </div>

        <div className="mb-12 flex w-full gap-3">
          <button
            onClick={() => setActiveTab('system')}
            className={`btn2 w-full rounded-full px-4 py-2 transition-all duration-300 ${activeTab === 'system' ? 'bg-blue-primary text-white' : 'border-blue-primary text-blue-primary border bg-white'}`}
          >
            자동화 시스템
          </button>
          <button
            onClick={() => setActiveTab('development')}
            className={`btn2 w-full rounded-full px-4 py-2 transition-all duration-300 ${activeTab === 'development' ? 'bg-blue-primary text-white' : 'border-blue-primary text-blue-primary border bg-white'}`}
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
