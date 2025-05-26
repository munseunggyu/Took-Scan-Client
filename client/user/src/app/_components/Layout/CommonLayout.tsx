import { Footer, Header } from '@/components'

import type { LayoutProps } from '@/types'
import { Suspense } from 'react'

export const CommonLayout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen w-full flex-col bg-white">
      <Header />
      <Suspense fallback={<div>Loading...</div>}>
        <main className="h-full w-full">{children}</main>
      </Suspense>
      <Footer />
    </div>
  )
}
