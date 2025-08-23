'use client'

import { Footer, Header } from '@/components' //이후 푸터 추가예정

import type { LayoutProps } from '@/types'
import { Loading } from '@tookscan/components'
import { Suspense } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export const CommonLayout = ({ children }: LayoutProps) => {
  const pathname = usePathname()
  const isSpecialPage =
    pathname === '/' ||
    pathname === '/introduce' ||
    pathname === '/introduce/howTouse'

  return (
    <div className="mx-auto flex min-h-screen w-full flex-col">
      <Header />
      <Suspense fallback={<Loading />}>
        <main className="mx-auto flex h-full w-full flex-1 flex-col">
          {children}
        </main>
      </Suspense>
      <Footer isShow={false} />

      {/* PC용 일반 버튼 - 서비스소개와 랜딩 페이지만 표시 */}
      {isSpecialPage && (
        <div className="hidden w-full bg-[#DBE9FF] px-6 py-8 lg:block">
          <div className="w-full">
            <Link href="/apply" className="block w-full">
              <button className="btn1 bg-blue-primary w-full rounded-lg px-6 py-3 text-white transition-all hover:bg-[#1F45AA] hover:shadow-xl">
                ⚡ 딱 3분, PDF 스캔하기
              </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
