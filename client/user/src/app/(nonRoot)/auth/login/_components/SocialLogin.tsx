'use client'

import { useDevice } from '@/components/common/DeviceProvider'
import { useSocialLogin } from '@/hooks/useSocaiLogin'
import { Icon } from '@tookscan/components'
import clsx from 'clsx'
import Link from 'next/link'

const SocialLogin = () => {
  const { isMobile } = useDevice()
  const { handleGoogleLogin, socialHref } = useSocialLogin()

  const socialLoginOptions = [
    {
      id: 'kakao' as const,
      href: socialHref('kakao'),
      className: 'bg-[#FEE500]',
      iconSize: { mobile: 18, desktop: 34 },
      text: '카카오 로그인',
    },
    {
      id: 'naver' as const,
      href: socialHref('naver'),
      className: 'bg-[#03C75A] text-[18px] leading-6 text-white',
      iconSize: { mobile: 18, desktop: 32 },
      text: '네이버 로그인',
    },
    {
      id: 'google' as const,
      href: socialHref('google'),
      className: 'border-black-400 border',
      iconSize: { mobile: 24, desktop: 36 },
      text: <span className="font-semibold">Google 로그인</span>,
      onClick: handleGoogleLogin,
    },
  ]

  return (
    <div className="w-full">
      <h3 className="h3 mb-4">SNS 로그인</h3>
      <div className="flex flex-col gap-3 lg:flex-row lg:justify-center lg:gap-6">
        {socialLoginOptions.map(
          ({ id, href, className, iconSize, text, onClick }) => (
            <Link
              key={id}
              className={clsx(
                'flex h-[54px] w-full items-center justify-center gap-2 rounded-md lg:h-[80px] lg:w-[80px] lg:rounded-full',
                className
              )}
              href={href}
              onClick={onClick}
              replace
            >
              <Icon
                id={id}
                width={isMobile ? iconSize.mobile : iconSize.desktop}
                height={isMobile ? iconSize.mobile : iconSize.desktop}
              />
              {isMobile && text}
            </Link>
          )
        )}
      </div>
    </div>
  )
}

export default SocialLogin
