'use server'

import { Button, Icon } from '@tookscan/components'
import Image from 'next/image'
import Link from 'next/link'
import Hero1 from './_assets/image/hero1.svg'
import IntroductionSection from './_components/IntroductionSection'
import HowItWorksSection from './_components/HowItWorksSection'
import QualitySection from './_components/QualitySection'
import ReviewSection from './_components/ReviewSection'
import { Footer } from '@/components'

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
            툭, 스캔
          </p>
        </div>
        <Link href="/apply" className="w-fit">
          <button className="text-blue-primary btn1 border-blue-primary mb-8 w-full rounded-md border bg-white p-2">
            + 신청하러 가기
          </button>
        </Link>
        <Image src={Hero1} alt="메인화면" width={327} height={343} />
      </section>

      <IntroductionSection />
      <HowItWorksSection />
      <QualitySection />
      <ReviewSection />

      <Footer />
      <div className="flex w-full flex-col items-center justify-center px-6 py-5">
        <Link href="/apply" className="mt-2 w-full">
          <button className="btn1 bg-blue-primary w-full rounded-lg px-6 py-2 text-white transition-colors hover:bg-[#1F45AA]">
            PDF 스캔하러 가기
          </button>
        </Link>
      </div>
    </div>
  )
}
export default Landing
