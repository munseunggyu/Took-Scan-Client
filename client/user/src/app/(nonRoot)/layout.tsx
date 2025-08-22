import type { LayoutProps } from '@/types/common'
import clsx from 'clsx'

const Layout = ({ children }: LayoutProps) => {
  return (
    <div
      // bg-blue-secondary 추후 PC확인 후 추가
      className={clsx(' flex h-full w-full flex-1 flex-col')}
    >
      {children}
    </div>
  )
}

export default Layout
