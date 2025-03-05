import type { LayoutProps } from '@/types'

const Common = ({ children }: LayoutProps) => {
  return (
    <div className="flex min-h-screen flex-col bg-blue-secondary">
      {children}
    </div>
  )
}

export default Common
