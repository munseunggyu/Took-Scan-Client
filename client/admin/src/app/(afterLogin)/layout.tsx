import { CommonLayout } from '@/app/(afterLogin)/_components'
import type { LayoutProps } from '@/types'

const Layout = ({ children }: LayoutProps) => {
  return <CommonLayout>{children}</CommonLayout>
}

export default Layout
