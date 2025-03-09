'use client'
import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { features2 } from '../../_utils/onlyTookscan'

const Exclusive = () => {
  const sliderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const slider = sliderRef.current
    if (!slider) return
    let animationFrame: number
    let isPaused = false

    const handleMouseEnter = () => (isPaused = true)
    const handleMouseLeave = () => (isPaused = false)

    slider.addEventListener('mouseenter', handleMouseEnter)
    slider.addEventListener('mouseleave', handleMouseLeave)

    const scroll = () => {
      if (!isPaused) {
        slider.scrollLeft += 1
        if (slider.scrollLeft >= slider.scrollWidth / 2) {
          slider.scrollLeft = 0 // 절반 이상 가면 처음으로 이동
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
      id="section6"
      className="flex w-full items-center justify-center bg-white px-[1rem] py-[4rem] lg:py-[6.25rem]"
    >
      <div className="w-full max-w-[72rem] items-center justify-center overflow-hidden">
        <div className="mb-8 w-full">
          <span className="text-[1.25rem] font-semibold text-blue-500">
            서비스 소개
          </span>
          <h2 className="mt-2 title1">
            이런점이 <br /> 우리만 할 수 있어요
          </h2>
          <p className="mt-2 text-gray-600 body1">
            툭스캔에서 자신있게 소개드려요.
          </p>
        </div>

        <div className="flex items-center justify-center overflow-hidden py-10">
          <div
            ref={sliderRef}
            className="hide-scrollbar flex gap-6 overflow-x-scroll scroll-smooth whitespace-nowrap"
          >
            {[...features2, ...features2].map((feature, index) => (
              <div
                key={`${feature.title}-${index}`}
                className="relative h-[16.5rem] w-[19.75rem] flex-none overflow-hidden rounded-2xl bg-[linear-gradient(180deg,#5592FC_0%,#5894FC_50%,#93BBFF_100%)] shadow-md lg:h-[23.75rem] lg:w-[32.5rem]"
              >
                <div className="absolute bottom-[1rem] left-[1rem] z-10 lg:bottom-[2.5rem] lg:left-[2.5rem]">
                  <div className="mb-3 flex flex-row flex-wrap gap-2">
                    {feature.tag.split('|').map((tagItem, i) => (
                      <span
                        key={i}
                        className="inline-block rounded-full bg-white px-3 py-1 text-sm font-semibold text-blue-primary shadow md:text-base lg:text-lg"
                      >
                        {tagItem.trim()}
                      </span>
                    ))}
                  </div>
                  <h3 className="whitespace-pre-line text-base font-semibold text-white h1 md:text-lg lg:text-xl">
                    {feature.title}
                  </h3>
                  <p className="mb-4 whitespace-pre-line text-xs text-white body2 md:text-sm lg:text-base">
                    {feature.desc}
                  </p>
                </div>
                <div className="absolute right-[-1.8rem] top-1/2 z-0 h-[13rem] w-[13rem] -translate-y-1/2 lg:h-[18rem] lg:w-[18rem]">
                  <Image
                    src={feature.img || ''}
                    alt={feature.alt || 'default alt text'}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Exclusive
