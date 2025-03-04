'use client'
import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { effect } from '../../_utils/effect'

const HowItWorks = () => {
  const sliderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const slider = sliderRef.current
    if (!slider) return
    let animationFrame: number
    let isPaused = false

    const handleMouseEnter = () => {
      isPaused = true
    }
    const handleMouseLeave = () => {
      isPaused = false
    }

    slider.addEventListener('mouseenter', handleMouseEnter)
    slider.addEventListener('mouseleave', handleMouseLeave)

    const scroll = () => {
      if (!isPaused) {
        slider.scrollLeft += 1
        // 무한 스크롤 구현: 첫 번째 요소가 자연스럽게 이어지도록 처리
        if (slider.scrollLeft >= slider.scrollWidth / 2) {
          slider.scrollLeft -= slider.scrollWidth / 2
        }
      }
      animationFrame = requestAnimationFrame(scroll)
    }
    animationFrame = requestAnimationFrame(scroll)

    return () => {
      cancelAnimationFrame(animationFrame)
      slider.removeEventListener('mouseenter', handleMouseEnter)
      slider.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <section
      id="section3"
      className="flex w-full items-center justify-center bg-white px-[1rem] py-[4rem] text-black lg:py-[6.25rem]"
    >
      <div className="w-full max-w-[72rem] items-center justify-center px-4">
        <div className="mb-8">
          <span className="text-[1.25rem] font-semibold text-blue-500">
            서비스 소개
          </span>
          <h2 className="mt-2 title1">
            불필요한 시간은 줄이고 <br />
            안전하게 이용 가능한 툭스캔,
            <br /> 이렇게 사용하세요!
          </h2>
        </div>

        <div className="block py-10 lg:hidden">
          <div className="flex flex-col gap-6">
            {effect.map((feature, index) => (
              <div
                key={index}
                className="relative flex max-h-[35rem] w-full max-w-[33rem] flex-shrink-0 overflow-hidden rounded-2xl bg-[#F2F7FF] px-[1.5rem] pt-[1.5rem] text-start shadow-md"
              >
                <div className="flex flex-col">
                  <h3 className="whitespace-pre-line font-semibold text-black h1">
                    {feature.title}
                  </h3>
                  <p className="mb-4 whitespace-pre-line text-black body2">
                    {feature.desc}
                  </p>
                  <div className="relative flex h-[20rem] w-full max-w-[20rem] items-center justify-center lg:h-[25rem] lg:w-[25rem]">
                    <Image
                      src={feature.img as string}
                      alt={feature.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden overflow-hidden py-10 lg:block">
          <div
            ref={sliderRef}
            className="hide-scrollbar flex w-full flex-col gap-6 lg:flex-row lg:overflow-x-scroll"
            style={{ scrollBehavior: 'smooth', whiteSpace: 'nowrap' }}
          >
            {[...effect, ...effect].map((feature, index) => (
              <div
                key={index}
                className="relative flex max-h-[35rem] w-full max-w-[35rem] flex-shrink-0 overflow-hidden rounded-2xl bg-[#F2F7FF] px-6 pt-8 shadow-md"
              >
                <div className="flex w-full flex-col items-center">
                  <h3 className="w-full whitespace-pre-line text-start font-semibold text-black h1">
                    {feature.title}
                  </h3>
                  <p className="mb-4 w-full whitespace-pre-line text-start text-black body2">
                    {feature.desc}
                  </p>
                  <div className="relative mt-[1rem] flex h-full max-h-[18rem] w-full max-w-[18rem] items-end justify-end lg:h-[30rem] lg:w-[25rem]">
                    <Image
                      src={feature.img as string}
                      alt={feature.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
