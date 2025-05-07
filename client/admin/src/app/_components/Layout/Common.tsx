import type { LayoutProps } from '@/types'

const Common = ({ children }: LayoutProps) => {
  return (
    <div className="bg-blue-secondary flex min-h-screen flex-col">
      {children}
    </div>
  )
}

export default Common
