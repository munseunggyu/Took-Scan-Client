'use client'

import { GoogleTagManager } from '@next/third-parties/google'

export const GoogleTagManagerScript = () => {
  const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID

  if (!GTM_ID) {
    console.warn('Google Tag Manager ID가 설정되지 않았습니다.')
    return null
  }

  return <GoogleTagManager gtmId={GTM_ID} />
}
