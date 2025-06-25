import {  Header } from '@/components' //이후 푸터 추가예정

import type { LayoutProps } from '@/types'
import { Suspense } from 'react'

export const CommonLayout = ({ children }: LayoutProps) => {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <Header />
      <Suspense fallback={<div>Loading...</div>}>
        <main className="flex h-full w-full flex-1 flex-col">{children}</main>
      </Suspense>
     
    </div>
  )
}
