import type { LayoutProps } from '@/types/common'
import { Banner } from '@tookscan/components'

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col">
      <Banner type={1} />
      <div className="flex h-full flex-col items-center py-20">{children}</div>
    </div>
  )
}
