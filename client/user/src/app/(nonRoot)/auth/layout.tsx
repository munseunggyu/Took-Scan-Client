'use server'

import type { LayoutProps } from '@/types/common'
import { AuthHeader } from './_components'

export default async function Layout({ children }: LayoutProps) {
  return (
    <div className="flex h-full flex-1 flex-col bg-white">
      <AuthHeader />
      {children}
    </div>
  )
}
