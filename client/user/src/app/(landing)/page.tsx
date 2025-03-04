'use client'
import { useState } from 'react'
import HomeSection from './_components/HomeSection'
import HowToUseSection from './_components/HowToUseSection'
import NavBar from './_components/Navbar'
import PricingSection from './_components/PricingSection'
import { Button } from '@tookscan/components'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import Took from './_assets/image/home/eyes.svg'
import Background from './_assets/image/mainbg.svg'

export default function Landing() {
  const [activeTab, setActiveTab] = useState('home')
  const router = useRouter()

  return (
    <div>
      <div className="flex flex-col">
        <div className="relative z-0 h-screen w-full">
          {/* 배경 이미지 */}
          <Image
            src={Background}
            alt="배경"
            layout="fill" // 이미지가 부모 div를 가득 채움
            objectFit="cover" // 화면 크기에 맞게 조정
            objectPosition="center" // 중앙 정렬
            priority // 성능 최적화를 위해 우선 로드
          />
          <div className="flex h-full w-full items-center justify-center">
            <div className="juistify-center flex max-w-[30rem] flex-col items-center gap-[3.12rem]">
              {/* 로고 */}
              <Image
                src={Took}
                alt="툭스캔"
                width={240}
                height={150}
                className="transform"
              />
              <div className="z-10 flex w-full flex-col items-center justify-center">
                <div className="font-bold text-white title1">
                  가벼운 대학생활
                </div>
                <div className="font-bold text-white title1">
                  툭스캔으로 시작하자!
                </div>
              </div>
              <Button
                className="z-10 w-full max-w-96 flex-1 text-[1.125rem] font-bold"
                variant="primary"
                size="lg"
                onClick={() => router.push('/apply')}
              >
                신청하러 가기
              </Button>
            </div>
          </div>
        </div>
        <NavBar activeTab={activeTab} onTabChange={setActiveTab} />
        {activeTab === 'home' && <HomeSection />}
        {activeTab === 'howToUse' && <HowToUseSection />}
        {activeTab === 'pricing' && <PricingSection />}
      </div>
    </div>
  )
}
