'use client'

import type { LayoutProps } from '@/types/common'
import { Banner } from '@tookscan/components'

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex w-full flex-col">
      <Banner type={1} />
      <div className="flex w-full justify-center px-4 py-12">{children}</div>
    </div>
  )
}
