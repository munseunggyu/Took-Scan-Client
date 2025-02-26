import { JoinProvider } from '@/app/(nonRoot)/(auth)/join/_context/JoinContext'
import type { LayoutProps } from '@/types'

const layout = ({ children }: LayoutProps) => {
  return <JoinProvider>{children}</JoinProvider>
}

export default layout
