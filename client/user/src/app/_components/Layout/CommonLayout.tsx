import { Header } from '@/components' //이후 푸터 추가예정

import type { LayoutProps } from '@/types'
import { Loading } from '@tookscan/components'
import { Suspense } from 'react'

export const CommonLayout = ({ children }: LayoutProps) => {
  return (
    // 임시 적용 <div className="flex min-h-screen w-full flex-col bg-white">
    <div className="mx-auto flex min-h-screen w-full max-w-[40rem] flex-col">
      <Header />
      <Suspense fallback={<Loading />}>
        <main className="flex h-full w-full flex-1 flex-col bg-white">
          {children}
        </main>
      </Suspense>
    </div>
  )
}
