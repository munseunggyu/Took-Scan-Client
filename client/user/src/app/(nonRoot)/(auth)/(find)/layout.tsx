import { TypeToggle } from '@/app/(nonRoot)/(auth)/(find)/_components/TypeToggle'
import type { LayoutProps } from '@/types'
const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="flex w-full flex-col items-center gap-8 py-12">
      <TypeToggle />
      {children}
    </div>
  )
}

export default Layout
