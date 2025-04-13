'use client'

import React, { useCallback } from 'react'
import GoogleIcon from '@/assets/images/signup/Google.svg'
import KakaoIcon from '@/assets/images/signup/Kakao.svg'
import { useLastPath } from '@tookscan/hooks'
import { devConsole } from '@tookscan/utils'
import Image from 'next/image'
import Link from 'next/link'

const SocialLogin = () => {
  const OAUTH_BASE_URL = process.env.NEXT_PUBLIC_API_URL
    ? `${process.env.NEXT_PUBLIC_API_URL}/oauth2/authorization`
    : (() => {
        throw new Error('NEXT_PUBLIC_API_URL 환경 변수가 설정되지 않았습니다.')
      })()

  const { lastPath } = useLastPath()

  const handleGoogleLogin = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      devConsole.log('lastPath=', lastPath)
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
    [lastPath, OAUTH_BASE_URL],
  )

  return (
    <div className="mx-auto flex w-full max-w-[25rem] flex-col space-y-2">
      {/* 카카오 로그인 버튼 */}
      <Link
        className="w-full"
        href={`${OAUTH_BASE_URL}/kakao?redirect-path=${lastPath}`}
        onClick={() => devConsole.log('lastPath=', lastPath)}
      >
        <Image
          src={KakaoIcon}
          alt="카카오 로그인"
          width={440}
          height={48}
          className="w-full"
        />
      </Link>
      {/* 구글 로그인 버튼 */}
      <Link
        className="w-full"
        href={`${OAUTH_BASE_URL}/google?redirect-path=${lastPath}`}
        onClick={handleGoogleLogin}
      >
        <Image
          src={GoogleIcon}
          alt="구글 로그인"
          width={440}
          height={48}
          className="w-full"
        />
      </Link>
    </div>
  )
}

export default SocialLogin
