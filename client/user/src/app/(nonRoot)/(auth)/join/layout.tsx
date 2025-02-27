import { JoinProvider } from '@/app/(nonRoot)/(auth)/join/_context/JoinContext'
import type { LayoutProps } from '@/types'
import { Suspense } from 'react'

const layout = ({ children }: LayoutProps) => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <JoinProvider>{children}</JoinProvider>
    </Suspense>
  )
}

export default layout
