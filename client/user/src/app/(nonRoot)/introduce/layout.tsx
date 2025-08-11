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
    <div className="flex w-full flex-col">
      <div className="sticky top-0 z-30 bg-white px-6 pb-4 pt-8">
        <p className="title1 text-start">
          쉽고 편리한
          <br />
          툭스캔을 소개해요
        </p>
      </div>
      <IntroduceTabs />
      <main className="flex w-full justify-center">
        <div className="flex w-full flex-col items-center">{children}</div>
      </main>
    </div>
  )
}
