'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { TookProfile1 } from '../_assets/image/tookprofile'
import { TookProfile2 } from '../_assets/image/tookprofile2'
import { TookProfile3 } from '../_assets/image/tookprofile3'

const testimonials = [
  {
    id: 1,
    name: '김*진',
    role: '대학생, 전공서적 위주',
    content:
      '책이 너무 무거워서 등교할 때 힘들었는데... \n 툭스캔 덕분에 PDF로 정리돼서 진짜 살 것 같아요!',
  },
  {
    id: 2,
    name: '장*재',
    role: '대학원생, 전공서적 위주',
    content:
      '스캔 품질이 생각보다 훨씬 좋아서 깜짝 놀랐어요.\n 이 퀄리티에 이 가격이라는게 안믿겨지네요. ',
  },
  {
    id: 3,
    name: '이*연',
    role: ' 직장인, 취미서적 위주',
    content:
      '사이트에서 주문을 바로 수정할 수 있어 편했어요. \n 원하는 걸 정확히 챙겨주는 느낌이었습니다.',
  },
]

export default function RecordSection() {
  const [currentIndex, setCurrentIndex] = useState(1) // 처음 위치를 "복제 첫 슬라이드"로 설정
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const transitionRef = useRef<HTMLDivElement>(null)

  // 앞뒤로 한 세트만 복제
  const extendedTestimonials = [
    testimonials[testimonials.length - 1],
    ...testimonials,
    testimonials[0],
  ]

  const nextSlide = useCallback(() => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentIndex((prev) => prev + 1)
  }, [isTransitioning])

  // 자동 슬라이드
  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(() => nextSlide(), 3000)
    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide])

  const prevSlide = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentIndex((prev) => prev - 1)
  }

  // transitionend 후 인덱스 보정
  const handleTransitionEnd = () => {
    setIsTransitioning(false)
    if (currentIndex === extendedTestimonials.length - 1) {
      setCurrentIndex(1) // 맨 끝에서 처음으로 점프
    }
    if (currentIndex === 0) {
      setCurrentIndex(extendedTestimonials.length - 2) // 맨 앞으로 점프
    }
  }

  // 터치/스와이프 기능
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd || isTransitioning) return

    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > 50
    const isRightSwipe = distance < -50

    if (isLeftSwipe) {
      nextSlide() // 항상 앞으로만
    }
    if (isRightSwipe) {
      prevSlide() // 항상 뒤로만
    }

    setTouchStart(0)
    setTouchEnd(0)
  }

  // dot 클릭
  const goToSlide = (index: number) => {
    setIsAutoPlaying(false)
    setCurrentIndex(index + 1)
    setTimeout(() => setIsAutoPlaying(true), 3000)
  }

  return (
    <section className="flex w-full justify-center bg-[#DBE9FF] px-6 py-14">
      <div className="w-full">
        <div className="mb-8 text-center">
          <h2 className="text-[1.75rem] font-bold">
            툭스캔,
            <br />
            써보니까 어땠나요?
          </h2>
        </div>

        <div
          className="relative mb-8 w-full overflow-hidden rounded-2xl bg-white"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            ref={transitionRef}
            className={`flex ${
              isTransitioning
                ? 'transition-transform duration-500 ease-in-out'
                : ''
            }`}
            style={{
              width: `${extendedTestimonials.length * 100}%`, // 전체 길이 설정
              transform: `translateX(-${(100 / extendedTestimonials.length) * currentIndex}%)`, // % 단위 이동
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {extendedTestimonials.map((testimonial, index) => (
              <div
                key={index}
                className="box-border flex-shrink-0 p-6"
                style={{ width: `${100 / extendedTestimonials.length}%` }} // % 단위로 설정
              >
                <div className="flex flex-col gap-3">
                  <div className="flex flex-row items-center gap-3">
                    <div className="flex-shrink-0">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full">
                        {testimonial.id === 1 && <TookProfile1 />}
                        {testimonial.id === 2 && <TookProfile2 />}
                        {testimonial.id === 3 && <TookProfile3 />}
                      </div>
                    </div>
                    <div className="flex-1 justify-center">
                      <div className="mb-2 text-[1.125rem] font-bold">
                        {testimonial.name} ({testimonial.role})
                      </div>
                    </div>
                  </div>
                  <div className="text-text-normal whitespace-pre-line text-[0.875rem] leading-relaxed">
                    {testimonial.content}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 w-2 rounded-full transition-all ${
                currentIndex - 1 === index ? 'bg-[#1F45AA]' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
