'use server'

import { FormProvider } from '@/app/(nonRoot)/auth/_components'
import type { LayoutProps } from '@/types/common'

export default async function Layout({ children }: LayoutProps) {
  return (
    <FormProvider>{children}</FormProvider>
  )
}
