'use server'

import { CommonLayout, Providers } from '@/app/_components'
import Maintenance from '@/app/_components/Layout/Maintenance'
import { GoogleTagManager, GoogleTagManagerNoScript } from '@/components'
import type { LayoutProps } from '@/types/common'
import '@tookscan/styles/globals.css'
import '@tookscan/styles/reset.css'

export async function generateMetadata() {
  return {
    title: 'Took Scan',
    description:
      '비대면으로 간편하고, 안전하게! 북스캔의 새로운 기준을 소개드려요. 한 방에 툭스캔!',
    icons: {
      icon: '/images/favicon.png',
      shortcut: '/images/favicon.png',
      apple: '/images/favicon.png',
    },
    openGraph: {
      type: 'website',
      title: '툭스캔, 가장 합리적인 비대면 스캔',
      description:
        '비대면으로 간편하고, 안전하게! 북스캔의 새로운 기준을 소개드려요. 한 방에 툭스캔!',
      url: 'https://tookscan.com',
      images: ['/images/tookscan-thumbnail.png'],
      locale: 'ko_KR',
    },
  }
}

export default async function RootLayout({ children }: LayoutProps) {
  const isMaintenanceMode = process.env.NEXT_PUBLIC_MAINTENANCE_MODE === 'true'

  if (isMaintenanceMode) {
    return <Maintenance />
  }
  return (
    <html lang="ko">
      <GoogleTagManager />
      <body>
        <GoogleTagManagerNoScript />
        <Providers>
          <CommonLayout>{children}</CommonLayout>
        </Providers>
      </body>
    </html>
  )
}
