'use server'

import { Footer } from '@/components'
import HowItWorksSection from './_components/HowItWorksSection'

import Link from 'next/link'
import { HeroIcon } from './_assets/image/HeroIcon'
import { HeroIcon as HeroIconPc } from './_assets/image/HeroIconPc'
import ComparisonSection from './_components/ComparisonSection'
import ProblemSection from './_components/ProblemSection'
import QnASection from './_components/QnASection'
import RecordSection from './_components/RecordSection'
import ReviewSection from './_components/ReviewSection'

const Landing = async () => {
  return (
    <div className="lg:m-[2.5rem]">
      <section className="relative z-10 flex w-full flex-col items-center justify-center rounded-t-lg bg-gradient-to-b from-[#147AFF] to-[#C8E0FF] px-6 py-10">
        <div className="flex flex-col items-center justify-center gap-3 lg:px-[5rem]">
          <div className="borderborder-blue-100 inline-block rounded-full bg-white px-2 py-1">
            <p className="caption1 lg:btn1 text-blue-primary">
              비대면 스캔 플랫폼
            </p>
          </div>
          <div>
            <p className="text-center text-[1.75rem] font-bold text-white lg:text-[2.235rem]">
              무거운 책을 PDF로 <br /> 간편하게 툭, 스캔
            </p>
          </div>
          <div>
            <p className="lg:h3 mb-4 text-center text-[1rem] text-[#B5D5FF]">
              요즘은 다들 PDF로 공부하잖아요.
            </p>
          </div>
        </div>

        {/* 모바일에서는 기존 아이콘, PC에서는 새로운 아이콘 */}
        <div className="lg:hidden">
          <HeroIcon />
        </div>
        <div className="mt-10 hidden w-full lg:block">
          <HeroIconPc />
        </div>
        <Link href="/apply" className="w-full">
          <button className="text-blue-primary border-blue-primary mb-8 mt-14 w-full rounded-full border bg-white px-4 py-5 text-[1.125rem] font-semibold">
            지금 바로 스캔하기
          </button>
        </Link>
      </section>
      <ComparisonSection />
      {/* 새로운 섹션 */}
      <section className="w-full bg-black px-6 py-14">
        <div className="mx-auto max-w-md text-center">
          <div className="mb-4">
            <p className="lg:body2 text-[0.875rem] text-white">
              무거운 책, 꼭 들고 다녀야 할까요?
              <br /> 언제 어디서나 가볍게 공부할 방법, 없을까요?
            </p>
          </div>

          <div>
            <p className="lg:h1 text-[1.25rem] font-bold text-[#84B1FF]">
              툭스캔은 이 질문에서 출발했습니다.
            </p>
          </div>
        </div>
      </section>
      <ProblemSection />
      <ReviewSection />
      <HowItWorksSection />
      <RecordSection />
      <QnASection />

   

      {/* 플로팅 버튼을 위한 여백 */}
      <div className="h-20"></div>
      {/* 플로팅 버튼 */}
      <div className="fixed bottom-6 left-1/2 z-[9998] w-[calc(100%-3rem)] max-w-md -translate-x-1/2 transform lg:hidden">
        <Link href="/apply" className="block w-full">
          <button className="btn1 bg-blue-primary w-full rounded-lg px-6 py-3 text-white shadow-lg transition-all hover:bg-[#1F45AA] hover:shadow-xl">
            ⚡딱 3분, PDF 스캔하기
          </button>
        </Link>
      </div>
    </div>
  )
}
export default Landing
