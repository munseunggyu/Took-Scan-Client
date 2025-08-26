import type { LayoutProps } from '@/types/common'
import clsx from 'clsx'

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className={clsx('flex h-full w-full flex-1 flex-col')}>
      <div className="mx-auto flex h-full w-full max-w-[700px] flex-1 flex-col lg:my-10">
        {children}
      </div>
    </div>
  )
}

export default Layout
