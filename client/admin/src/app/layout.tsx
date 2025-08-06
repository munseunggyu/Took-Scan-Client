'use server'

import { Maintenance, Providers } from '@/app/_components'
import Common from '@/app/_components/Layout/Common'
import type { LayoutProps } from '@/types/common'
import { generateMetadata } from '@/utils'
import { generateViewport } from '@tookscan/utils'

import { ProtectAdmin } from '@/components/common/ProtectAdmin'
import '@tookscan/styles/globals.css'
import '@tookscan/styles/reset.css'

export { generateMetadata, generateViewport }

export default async function RootLayout({ children }: LayoutProps) {
  const isMaintenanceMode = process.env.NEXT_PUBLIC_MAINTENANCE_MODE === 'true'

  if (isMaintenanceMode) {
    return <Maintenance />
  }

  return (
    <html lang="ko">
      <body>
        <Providers>
          <Common>{children}</Common>
          <ProtectAdmin />
        </Providers>
      </body>
    </html>
  )
}
