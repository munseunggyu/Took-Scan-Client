'use server'

import { CommonLayout, Meta, Providers } from '@/app/_components'
import Maintenance from '@/app/_components/Layout/Maintenance'
import { GoogleTagManagerNoScript } from '@/components'
import type { LayoutProps } from '@/types/common'
import '@tookscan/styles/globals.css'
import '@tookscan/styles/reset.css'

const RootLayout = async ({ children }: LayoutProps) => {
  const isMaintenanceMode = process.env.NEXT_PUBLIC_MAINTENANCE_MODE === 'true'

  if (isMaintenanceMode) {
    return <Maintenance />
  }
  return (
    <html lang="ko">
      <Meta />
      <body>
        <GoogleTagManagerNoScript />
        <Providers>
          <CommonLayout>{children}</CommonLayout>
        </Providers>
      </body>
    </html>
  )
}

export default RootLayout
