import type { LayoutProps } from '@/types/common'
import { Banner } from '@tookscan/components'
import { Suspense } from 'react'

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col">
      <Suspense fallback={<div>Loading...</div>}>
        <Banner type={1} />

        <div className="flex h-full flex-col items-center px-[1rem] py-20">
          {children}
        </div>
      </Suspense>
    </div>
  )
}
