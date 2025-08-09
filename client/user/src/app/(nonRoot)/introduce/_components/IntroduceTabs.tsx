'use client'

import { useIsMobile } from '@tookscan/hooks'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { useRef, useState, useEffect } from 'react'

const tabs = [
  { path: '/introduce', name: '서비스 소개' },
  { path: '/introduce/howTouse', name: '이용 방법' },
  { path: '/introduce/precautions', name: '유의 사항' },
  { path: '/introduce/faq', name: '자주묻는질문' },
]

export const IntroduceTabs = () => {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  useIsMobile()

  const scrollRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  // tab=faq 파라미터가 있을 때 자동으로 FAQ 탭으로 스크롤
  useEffect(() => {
    const tab = searchParams.get('tab')
    if (tab === 'faq' && scrollRef.current) {
      // FAQ 탭의 위치를 찾아서 스크롤
      const faqTabIndex = tabs.findIndex((tab) => tab.path === '/introduce/faq')
      if (faqTabIndex !== -1) {
        // 탭 너비와 패딩을 고려하여 스크롤 위치 계산
        const tabWidth = 120 // 대략적인 탭 너비 (px)
        const scrollPosition = faqTabIndex * tabWidth
        scrollRef.current.scrollLeft = scrollPosition
      }
    }
  }, [searchParams])

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return
    setIsDragging(true)
    setStartX(e.pageX - scrollRef.current.offsetLeft)
    setScrollLeft(scrollRef.current.scrollLeft)
  }

  const onMouseLeave = () => {
    setIsDragging(false)
  }

  const onMouseUp = () => {
    setIsDragging(false)
  }

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollRef.current) return
    e.preventDefault() // y축 이동을 완전히 무시
    const x = e.pageX - scrollRef.current.offsetLeft
    const walk = (x - startX) * 1.5 // 드래그 감도 조절
    scrollRef.current.scrollLeft = scrollLeft - walk
  }

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return
    setIsDragging(true)
    setStartX(e.touches[0].pageX - scrollRef.current.offsetLeft)
    setScrollLeft(scrollRef.current.scrollLeft)
  }

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollRef.current) return
    e.preventDefault() // 수직 스크롤 방지
    const x = e.touches[0].pageX - scrollRef.current.offsetLeft
    const walk = (x - startX) * 1.5
    scrollRef.current.scrollLeft = scrollLeft - walk
  }

  const onTouchEnd = () => {
    setIsDragging(false)
  }

  return (
    <nav className="sticky top-[64px] z-20 w-full select-none bg-white">
      <div
        className="w-full cursor-grab overflow-x-auto overflow-y-hidden border-b-[1px] border-b-gray-200 [-ms-overflow-style:none] [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
        ref={scrollRef}
        onMouseDown={onMouseDown}
        onMouseLeave={onMouseLeave}
        onMouseUp={onMouseUp}
        onMouseMove={onMouseMove}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="relative flex min-w-max items-center justify-start">
          {tabs.map((tab) => {
            const isActive = pathname === tab.path
            return (
              <Link
                href={tab.path}
                key={tab.path}
                className="relative flex-shrink-0 px-6 py-4 text-center"
              >
                <span
                  className={`h2 whitespace-nowrap ${isActive ? 'font-bold text-blue-500' : 'text-gray-400'} `}
                >
                  {tab.name}
                </span>
                {isActive && (
                  <div className="absolute bottom-[-1px] left-0 h-[3px] w-full bg-blue-500" />
                )}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
