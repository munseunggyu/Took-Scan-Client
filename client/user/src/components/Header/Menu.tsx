'use client'

import { useGetOrderList } from '@/api/order'
import { useSocialLogin } from '@/hooks/useSocaiLogin'
import { useLogout } from '@tookscan/api/auth'
import { Icon } from '@tookscan/components'
import { useAuth } from '@tookscan/hooks'
import { useDrawer } from '@tookscan/hooks/useDrawer'
import clsx from 'clsx'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { OrderStatusCount } from '../Order/list'
import { WithdrawModal } from '../Withdraw/WithdrawModal'
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getUserDetail } from '@/api/user'

interface Props {
  menuItems: {
    label: string
    href: string
  }[]
}

export function Menu({
  menuItems,
  onWithdrawClick,
}: Props & { onWithdrawClick?: () => void }) {
  const { username, isLogin } = useAuth()
  const { close } = useDrawer()
  const { mutate: logoutMutate } = useLogout()
  const pathname = usePathname()
  const { handleGoogleLogin, socialHref } = useSocialLogin()

  const { statusCount } = useGetOrderList({
    searchParams: {
      size: 5,
      sort: 'createdAt' as const,
      orderStatus: 'all' as const,
      searchDuration: 'all',
    },
    enabled: isLogin,
  })

  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false)

  const { data: userDetail } = useQuery({
    queryKey: ['userDetail'],
    queryFn: getUserDetail,
  })

  const handleWithdrawClick = () => {
    close()
    setIsWithdrawModalOpen(true)
  }

  const loginItems = [
    {
      img: '/images/login-circle/kakao_circle.png',
      href: socialHref('kakao'),
    },
    {
      img: '/images/login-circle/naver_circle.png',
      href: socialHref('naver'),
    },
    {
      img: '/images/login-circle/google_circle.png',
      href: socialHref('google'),
      onClick: handleGoogleLogin,
    },
    {
      img: '/images/login-circle/tookscan_circle.png',
      href: '/auth/join',
    },
  ]

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex items-center justify-between py-2.5">
        <div className="flex items-center gap-2">
          <MenuLink onClick={close} href={isLogin ? '/profile/user' : '#'}>
            <Image
              src="/images/avatar/avatar1.png"
              alt="logo"
              width={44}
              height={44}
              priority
            />
          </MenuLink>
          <div>
            {isLogin ? (
              <div className="flex flex-col">
                <span className="body2 text-text-alternative">안녕하세요</span>
                <span className="h2">{username} 님</span>
              </div>
            ) : (
              <div className="h3 flex flex-col">
                <p>
                  <MenuLink
                    onClick={close}
                    className="underline"
                    href="/auth/login"
                  >
                    로그인
                  </MenuLink>
                  하고
                </p>
                <span>툭스캔과 함께해요</span>
              </div>
            )}
          </div>
        </div>
        <button onClick={close} className="rounded-lg p-2 hover:bg-gray-100">
          <Icon
            id="close"
            className="text-text-normal"
            width={20}
            height={20}
          />
        </button>
      </div>
      {!isLogin && (
        <ul className="flex list-none justify-center gap-[15px] p-0 py-3">
          {loginItems.map((item) => (
            <li key={item.img}>
              <Link href={item.href} onClick={item.onClick}>
                <Image src={item.img} alt={item.img} width={44} height={44} />
              </Link>
            </li>
          ))}
        </ul>
      )}

      {isLogin && (
        <div>
          <div className="mt-4 flex items-center gap-2">
            <Link
              href="/profile/order"
              className="btn2 text-text-alternative flex items-center"
            >
              주문목록
              <Icon id="chevron-right" width={14} height={14} className="" />
            </Link>
          </div>
          <div className="py-3">
            <OrderStatusCount statusCount={statusCount} />
          </div>
        </div>
      )}

      {/* 메뉴 아이템들 */}
      <div className="mt-8">
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <MenuLink
              key={item.label}
              className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left hover:bg-gray-50"
              onClick={close}
              href={item.href}
            >
              <span
                className={clsx(
                  'text-text-normal',
                  item.href === pathname ? 'h3' : 'body1'
                )}
              >
                {item.label}
              </span>
              <Icon
                id="chevron-right"
                width={20}
                height={20}
                className="text-text-alternative"
              />
            </MenuLink>
          ))}
        </nav>
      </div>
      <div className="mt-auto flex flex-col gap-3">
        <a
          href="https://www.instagram.com/tookscan?igsh=Z3FtbXQxZWo2MXR6"
          target="_blank"
        >
          <Image
            src="/images/sns/tookscan_instagram.png"
            alt="instagram"
            width={288}
            height={80}
            className="w-full"
          />
        </a>
        <a href="https://blog.naver.com/tookscan" target="_blank">
          <Image
            src="/images/sns/tookscan_blog.png"
            alt="blog"
            width={288}
            height={80}
            className="w-full"
          />
        </a>
      </div>

      {isLogin && (
        <div className="text-text-alternative btn1 mt-5 flex items-center justify-center gap-2">
          <button
            onClick={() => {
              logoutMutate()
            }}
          >
            로그아웃
          </button>
          <span>|</span>
          <button onClick={() => setIsWithdrawModalOpen(true)}>
            회원 탈퇴
          </button>
        </div>
      )}

      {isWithdrawModalOpen && userDetail?.serial_id && (
        <WithdrawModal
          statusCount={statusCount}
          onClose={() => setIsWithdrawModalOpen(false)}
          userId={userDetail.serial_id}
        />
      )}
    </div>
  )
}

function MenuLink({
  href,
  children,
  onClick,
  className,
}: {
  href: string
  children: React.ReactNode
  onClick: () => void
  className?: string
}) {
  return (
    <Link onClick={onClick} href={href} className={className}>
      {children}
    </Link>
  )
}
