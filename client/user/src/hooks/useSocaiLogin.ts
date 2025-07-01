import { useLastPath } from '@tookscan/hooks'
import { useCallback } from 'react'

export const useSocialLogin = () => {
  const OAUTH_BASE_URL = process.env.NEXT_PUBLIC_API_URL
    ? `${process.env.NEXT_PUBLIC_API_URL}/oauth2/authorization`
    : (() => {
        throw new Error('NEXT_PUBLIC_API_URL 환경 변수가 설정되지 않았습니다.')
      })()

  const { lastPath } = useLastPath()

  const handleGoogleLogin = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      const ua = navigator.userAgent || navigator.vendor
      const isInstagram = ua.includes('Instagram')
      const isAndroid = /Android/.test(ua)
      const isIOS = /iPhone|iPad|iPod/.test(ua)

      if (isInstagram) {
        // 인스타그램 인앱 브라우저라면 기본 내비게이션을 막음
        e.preventDefault()
        const googleAuthUrl = `${OAUTH_BASE_URL}/google?redirect-path=${lastPath}`

        if (isAndroid) {
          // 안드로이드: Chrome으로 강제 실행 (intent URL 사용)
          const urlWithoutProtocol = googleAuthUrl.replace(/^https?:\/\//, '')
          window.location.href = `intent://${urlWithoutProtocol}#Intent;scheme=https;package=com.android.chrome;end`
        } else if (isIOS) {
          // 아이폰: 사용자에게 외부 브라우저에서 열도록 안내
          if (confirm('구글 로그인을 위해 Safari에서 열겠습니까?')) {
            window.location.href = googleAuthUrl
          }
        } else {
          // 기타 경우에는 그냥 이동
          window.location.href = googleAuthUrl
        }
      }
      // 인스타그램 인앱 브라우저가 아니라면 기본 링크 동작 그대로 진행
    },
    [lastPath, OAUTH_BASE_URL]
  )

  const socialHref = (provider: string) => {
    return `${OAUTH_BASE_URL}/${provider}?redirect-path=${lastPath}`
  }

  return {
    handleGoogleLogin,
    socialHref,
  }
}
