import { colors } from '@tookscan/config'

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
    twitter: {
      card: 'summary_large_image',
      title: '툭스캔, 가장 합리적인 비대면 스캔',
      description:
        '비대면으로 간편하고, 안전하게! 북스캔의 새로운 기준을 소개드려요. 한 방에 툭스캔!',
      images: ['/images/tookscan-thumbnail.png'],
    },
    viewport: 'width=device-width, initial-scale=1',
    robots: {
      index: true,
      follow: true,
    },
    themeColor: colors.blue.secondary,
  }
}
