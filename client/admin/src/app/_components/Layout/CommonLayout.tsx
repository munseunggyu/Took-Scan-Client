import type { LayoutProps } from '@/types'

export const CommonLayout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen w-full flex-col bg-white">
      <main className="h-full w-full">{children}</main>
    </div>
  )
}
