import { Footer, Header } from '@/components'
import type { LayoutProps } from '@/types'

export const CommonLayout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen w-full flex-col bg-white">
      <Header />
      <main className="h-full w-full">{children}</main>
      <Footer />
    </div>
  )
}
