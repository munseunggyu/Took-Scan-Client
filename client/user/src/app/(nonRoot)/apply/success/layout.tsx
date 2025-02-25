import type { LayoutProps } from '@/types/common'
import { Suspense } from 'react'
const layout = ({ children }: LayoutProps) => {
  return (
    <div className="flex w-full justify-center px-36 py-20">
      <Suspense fallback={<div>Loading page content...</div>}>
        {children}
      </Suspense>
    </div>
  )
}

export default layout
