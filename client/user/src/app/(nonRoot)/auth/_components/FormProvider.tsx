import type { LayoutProps } from '@/types'

export const FormProvider = ({ children }: LayoutProps) => {
  return (
    <div className="flex w-full rounded-lg bg-white px-4 py-6 lg:px-8">
      {children}
    </div>
  )
}
