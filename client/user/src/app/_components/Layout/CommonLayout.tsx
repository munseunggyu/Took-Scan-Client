import { Footer, Header } from '@/components' //이후 푸터 추가예정

import type { LayoutProps } from '@/types'
import { Loading } from '@tookscan/components'
import { Suspense } from 'react'

export const CommonLayout = ({ children }: LayoutProps) => {
  return (
    <div className="mx-auto flex min-h-screen w-full flex-col">
      <Header />
      <Suspense fallback={<Loading />}>
        <main className="mx-auto flex h-full w-full max-w-[620px] flex-1 flex-col bg-white lg:my-10 lg:overflow-hidden lg:rounded-[20px]">
          {children}
        </main>
      </Suspense>
      <Footer isShow={false} />
    </div>
  )
}
