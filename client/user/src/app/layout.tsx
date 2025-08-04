'use server'

import { CommonLayout, Providers } from '@/app/_components'
import Maintenance from '@/app/_components/Layout/Maintenance'
import { GoogleTagManagerScript, NaverAnalytics } from '@/components'
import type { LayoutProps } from '@/types/common'
import { generateMetadata } from '@/utils'
import { generateViewport } from '@tookscan/utils'
import VhScript from './_components/VhScript'

import { IS_PROD } from '@/utils/constants'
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
      <head>
        {IS_PROD && <GoogleTagManagerScript />}
        {IS_PROD && <NaverAnalytics />}
        <VhScript />
      </head>

      {/* <body>  */}
      {/* 추후 삭제 - 임시 배경 색 적용 */}
      <body className="bg-gray-100">
        <Providers>
          <CommonLayout>{children}</CommonLayout>
        </Providers>
      </body>
    </html>
  )
}
