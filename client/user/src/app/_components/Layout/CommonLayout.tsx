import { Footer, Header } from '@/components'
import type { LayoutProps } from '@/types'

export const CommonLayout = ({ children }: LayoutProps) => {
  return (
    <div className="flex min-h-screen w-screen flex-col">
      <Header />
      <main className="flex h-full w-full">{children}</main>
      <div className="flex w-full">
        <Footer />
      </div>
    </div>
  )
}
