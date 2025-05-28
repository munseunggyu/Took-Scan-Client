'use server'

import type { LayoutProps } from '@/types/common'
import { AuthHeader } from './_components'

export default async function Layout({ children }: LayoutProps) {
  return (
    <div className="bg-white">
      <AuthHeader />
      {children}
    </div>
  )
}
