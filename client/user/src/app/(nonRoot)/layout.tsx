import type { LayoutProps } from '@/types/common'
import clsx from 'clsx'

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className={clsx('bg-blue-secondary h-full w-full')}>{children}</div>
  )
}

export default Layout
