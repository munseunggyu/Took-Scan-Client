import { colors } from '@tookscan/config'

export async function generateMetadata() {
  return {
    title: '툭스캔 대시보드',
    description: '툭스캔 관리를 위한 대시보드입니다.',

    icons: {
      icon: '/images/favicon.png',
      shortcut: '/images/favicon.png',
      apple: '/images/favicon.png',
    },
    openGraph: {
      type: 'website',
      title: '툭스캔 대시보드',
      description: '툭스캔 서비스를 이용하는 사용자들을 위한 대시보드입니다.',

      images: ['/images/tookscan-thumbnail.png'],
      locale: 'ko_KR',
    },

    robots: {
      index: false,
      follow: false,
    },
    themeColor: colors.blue.secondary,
  }
}
