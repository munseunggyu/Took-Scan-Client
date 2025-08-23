'use client'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { IntroduceTabs } from './_components/IntroduceTabs'

export default function IntroduceLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return (
    <div className="flex w-full flex-col bg-[#DBE9FF]">
      <div className="sticky top-0 z-30 w-full bg-white shadow-sm">
        <div className="mx-auto w-full max-w-7xl px-6 pb-4 pt-8">
          <p className="text-start text-[1.5rem] font-bold lg:text-center lg:text-[2rem]">
            쉽고 편리한
            <br className="lg:hidden" />
            툭스캔을 소개해요
          </p>
          <IntroduceTabs />
        </div>
      </div>
      <main className="flex w-full justify-center">
        <div className="flex w-full max-w-7xl flex-col items-center lg:gap-5">
          {children}
        </div>
      </main>
    </div>
  )
}
