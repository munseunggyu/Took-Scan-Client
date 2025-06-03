import { Footer, Header } from '@/components'

import type { LayoutProps } from '@/types'
import { Suspense } from 'react'

export const CommonLayout = ({ children }: LayoutProps) => {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <Header />
      <Suspense fallback={<div>Loading...</div>}>
        <main className="flex h-full w-full flex-1 flex-col">{children}</main>
      </Suspense>
      <Footer />
    </div>
  )
}
