import type { LayoutProps } from '@/types/common'
import clsx from 'clsx'

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className={clsx('flex h-full w-full flex-1 flex-col')}>
      <div className="mx-auto flex h-full w-full max-w-[620px] flex-1 flex-col bg-white lg:my-10 lg:overflow-hidden lg:rounded-[20px]">
        {children}
      </div>
    </div>
  )
}

export default Layout
