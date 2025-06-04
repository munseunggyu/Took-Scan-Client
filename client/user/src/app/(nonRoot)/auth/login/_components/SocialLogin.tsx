'use client'

import { Icon } from '@tookscan/components'
import { useLastPath } from '@tookscan/hooks'
import { devConsole } from '@tookscan/utils'
import Link from 'next/link'
import React, { useCallback } from 'react'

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
    [lastPath, OAUTH_BASE_URL]
  )

  return (
    <div className="w-full px-6">
      <h3 className="h3 mb-4">SNS 로그인</h3>
      <div className="flex flex-col gap-3">
        <Link
          className="flex h-[54px] w-full items-center justify-center gap-2 rounded-md bg-[#FEE500]"
          href={`${OAUTH_BASE_URL}/kakao?redirect-path=${lastPath}`}
          onClick={() => devConsole.log('lastPath=', lastPath)}
        >
          <Icon id="kakao" width={18} height={18} />
          카카오 로그인
        </Link>
        <Link
          className="flex h-[54px] w-full items-center justify-center gap-2 rounded-md bg-[#03C75A] text-[18px] leading-6 text-white"
          href={`${OAUTH_BASE_URL}/naver?redirect-path=${lastPath}`}
          onClick={() => devConsole.log('lastPath=', lastPath)}
        >
          <Icon id="naver" width={18} height={18} />
          네이버 로그인
        </Link>
        <Link
          className="flex h-[54px] w-full items-center justify-center gap-2 rounded-md border border-black"
          href={`${OAUTH_BASE_URL}/google?redirect-path=${lastPath}`}
          onClick={handleGoogleLogin}
        >
          <Icon id="google" width={24} height={24} />
          <span className="font-semibold">Google</span> 로그인
        </Link>
      </div>
    </div>
  )
}

export default SocialLogin
