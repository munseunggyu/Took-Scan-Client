import type { LayoutProps } from '@/types'
import { Suspense } from 'react'

const layout = ({ children }: LayoutProps) => {
  return <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
}

export default layout
