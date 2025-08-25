'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

// 동적으로 Link를 import하여 hydration 문제 방지
const DynamicLink = dynamic(() => import('next/link'), { ssr: false })

export const SpecialPageButton = () => {
  const pathname = usePathname()
  const [isSpecialPage, setIsSpecialPage] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const checkSpecialPage = () => {
      const isSpecial =
        pathname === '/' ||
        pathname === '/introduce' ||
        pathname === '/introduce/howTouse'
      setIsSpecialPage(isSpecial)
    }

    checkSpecialPage()
  }, [pathname, mounted])

  // 서버 사이드 렌더링 중에는 아무것도 렌더링하지 않음
  if (!mounted) return null

  if (!isSpecialPage) return null

  return (
    <div className="hidden w-full bg-[#DBE9FF] px-6 py-8 lg:block">
      <div className="w-full">
        <DynamicLink href="/apply" className="block w-full">
          <button className="btn1 bg-blue-primary w-full rounded-lg px-6 py-3 text-white transition-all hover:bg-[#1F45AA] hover:shadow-xl">
            ⚡ 딱 3분, PDF 스캔하기
          </button>
        </DynamicLink>
      </div>
    </div>
  )
}
