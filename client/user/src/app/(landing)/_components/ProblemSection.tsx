// components/OverlapCards.tsx
import React from 'react'
import Image from 'next/image'
import Heavy from '../_assets/image/heavy.svg'
import Time from '../_assets/image/time.svg'
import Innovation from '../_assets/image/innovation.svg'

const ProblemSection = () => {
  return (
    <div className="flex w-full flex-col justify-center bg-white px-6 py-10">
      <div className="mb-12 flex flex-col items-center justify-center gap-2">
        <div className="text-blue-primary btn1 flex w-full flex-col items-center justify-center">
          툭스캔은 진짜 문제를 해결했어요
        </div>
        <div className="flex w-full flex-col items-center justify-center text-center text-[1.75rem] font-bold lg:text-[2.235rem]">
          책이 무거운게 문제일까요?
        </div>
        <div className="text-black-700 lg:h3 text-center text-[1rem]">
          진짜 문제는 따로 있어요
          <br />
          스캔 문화는 10년 전 그대로 라는 것
        </div>
      </div>
      <div className="flex w-full flex-col gap-4 lg:flex-row">
        <div className="text-text-normal flex w-full flex-col items-center justify-center gap-3 rounded-lg bg-[#ECEEF0] p-6 text-center text-[1.125rem] font-bold lg:h-[31rem] lg:text-[1.5rem]">
          <div>
            책은 무겁고, <br /> 오프라인 스캔방은 멀다
          </div>
          <div className="items-center justify-center lg:flex lg:h-[18.75rem] lg:w-[18.75rem]">
            <Image
              src={Heavy}
              alt="problem"
              className="h-auto w-auto lg:h-[14.125rem] lg:w-[17.5rem]"
            />
          </div>
        </div>
        <div className="text-text-normal flex w-full flex-col items-center justify-center gap-3 rounded-lg bg-[#ECEEF0] p-6 text-center text-[1.125rem] font-bold lg:text-[1.5rem]">
          <div>
            이동과 대기,
            <br />두 번 낭비되는 시간
          </div>
          <div className="items-center justify-center lg:flex lg:h-[18.75rem] lg:w-[18.75rem]">
            <Image
              src={Time}
              alt="problem"
              className="h-auto w-auto lg:h-[14.125rem] lg:w-[17.5rem]"
            />
          </div>
        </div>
        <div className="text-text-normal flex w-full flex-col items-center justify-center gap-3 rounded-lg bg-[#B5D5FF] p-6 text-center text-[1.125rem] font-bold">
          <div>
            이제는 달라져야 합니다 <br />
            3분이면 끝, PDF 신청하기
          </div>
          <div className="text-text-normal text-center text-[0.875rem] font-normal lg:text-[1.125rem]">
            책은 여전히 무겁습니다. <br />
            하지만 공부는 더 가볍게 할 수 있죠.
          </div>
          <div className="items-center justify-center lg:flex lg:h-[18.75rem] lg:w-[18.75rem]">
            <Image
              src={Innovation}
              alt="problem"
              className="h-auto w-auto lg:h-[14.125rem] lg:w-[17.5rem]"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProblemSection
