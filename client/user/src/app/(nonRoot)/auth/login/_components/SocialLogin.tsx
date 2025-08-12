'use client'

import { useSocialLogin } from '@/hooks/useSocaiLogin'
import { Icon } from '@tookscan/components'
import Link from 'next/link'

const SocialLogin = () => {
  const { handleGoogleLogin, socialHref } = useSocialLogin()

  return (
    <div className="w-full px-6">
      <h3 className="h3 mb-4">SNS 로그인</h3>
      <div className="flex flex-col gap-3">
        <Link
          className="flex h-[54px] w-full items-center justify-center gap-2 rounded-md bg-[#FEE500]"
          href={socialHref('kakao')}
          replace
        >
          <Icon id="kakao" width={18} height={18} />
          카카오 로그인
        </Link>
        <Link
          className="flex h-[54px] w-full items-center justify-center gap-2 rounded-md bg-[#03C75A] text-[18px] leading-6 text-white"
          href={socialHref('naver')}
          replace
        >
          <Icon id="naver" width={18} height={18} />
          네이버 로그인
        </Link>
        <Link
          className="flex h-[54px] w-full items-center justify-center gap-2 rounded-md border border-black"
          href={socialHref('google')}
          onClick={handleGoogleLogin}
          replace
        >
          <Icon id="google" width={24} height={24} />
          <span className="font-semibold">Google</span> 로그인
        </Link>
      </div>
    </div>
  )
}

export default SocialLogin
