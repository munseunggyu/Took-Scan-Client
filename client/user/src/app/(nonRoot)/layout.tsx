import type { LayoutProps } from '@/types/common'
import clsx from 'clsx'

const Layout = ({ children }: LayoutProps) => {
  return (
    <div
      className={clsx('bg-blue-secondary flex h-full w-full flex-1 flex-col')}
    >
      {children}
    </div>
  )
}

export default Layout
