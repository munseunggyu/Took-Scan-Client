import { IS_PROD } from './constants'

export async function generateMetadata() {
  if (!IS_PROD) return {}
  return {
    title: '툭스캔',
    description:
      '비대면으로 간편하고, 안전하게! 북스캔의 새로운 기준을 소개드려요. 한 방에 툭스캔!',
    metadataBase: new URL('https://tookscan.com'),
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
      metadataBase: new URL('https://tookscan.com'),
      url: 'https://tookscan.com',
      images: ['/images/tookscan-thumbnail.png'],
      locale: 'ko_KR',
    },
    twitter: {
      card: 'summary_large_image',
      title: '툭스캔, 가장 합리적인 비대면 스캔',
      description:
        '비대면으로 간편하고, 안전하게! 북스캔의 새로운 기준을 소개드려요. 한 방에 툭스캔!',
      metadataBase: new URL('https://tookscan.com'),
      images: ['/images/tookscan-thumbnail.png'],
    },
    robots: {
      index: true,
      follow: true,
    },
    verification: {
      google: 'danhaNZ8O6rhENJEPhAXFOs2th_DZTnsHNPJPefzR08',
      other: [
        {
          name: 'naver-site-verification',
          content: 'e357ebd1873800f145fbb8bd4b66f7cf062474aa',
        },
      ],
    },
  }
}
