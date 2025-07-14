'use server'

import { Footer } from '@/components'
import Link from 'next/link'
import { HeroIcon } from './_assets/image/HeroIcon'
import HowItWorksSection from './_components/HowItWorksSection'
import IntroductionSection from './_components/IntroductionSection'
import QualitySection from './_components/QualitySection'
import ReviewSection from './_components/ReviewSection'

const Landing = async () => {
  return (
    <div>
      <section className="relative z-10 flex w-full flex-col items-center justify-center bg-[linear-gradient(180deg,_var(--surface-primary,_#5592FC)_0%,_var(--Black-White,_#FFF)_100%)] px-6 py-10">
        <div className="mb-5 inline-block rounded-full border border-white px-2 py-1">
          <p className="caption1 text-white">비대면 스캔 플랫폼</p>
        </div>
        <div>
          <h1 className="body2 text-center text-white">
            언제까지 무거운 책 들고 다닐래?
          </h1>
          <p className="h1 mb-2 text-center text-white">
            무거운 책을 PDF로 간편하게
          </p>
          <p className="mb-4 text-center text-[2.5rem] font-bold text-white">
            툭- 스캔
          </p>
        </div>
        <Link href="/apply" className="w-fit">
          <button className="text-blue-primary btn1 border-blue-primary mb-8 w-full rounded-md border bg-white px-4 py-2">
            + 신청하러 가기
          </button>
        </Link>
        <HeroIcon />
      </section>

      <IntroductionSection />
      <HowItWorksSection />
      <QualitySection />
      <ReviewSection />

      <Footer />

      {/* 플로팅 버튼을 위한 여백 */}
      <div className="h-20"></div>

      {/* 플로팅 버튼 */}
      <div className="fixed bottom-6 left-1/2 z-[9998] w-[calc(100%-3rem)] max-w-md -translate-x-1/2 transform">
        <Link href="/apply" className="block w-full">
          <button className="btn1 bg-blue-primary w-full rounded-lg px-6 py-3 text-white shadow-lg transition-all hover:bg-[#1F45AA] hover:shadow-xl">
            PDF 스캔하러 가기
          </button>
        </Link>
      </div>
    </div>
  )
}
export default Landing
