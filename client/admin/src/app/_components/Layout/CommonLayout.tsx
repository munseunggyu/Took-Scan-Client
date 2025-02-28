import type { LayoutProps } from '@/types'
import { Sidebar } from './Sidebar'

export const CommonLayout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen w-full flex-col bg-white">
      <Sidebar />
      <main className="h-full w-full">{children}</main>
    </div>
  )
}
