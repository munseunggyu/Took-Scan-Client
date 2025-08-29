'use client'

import { topHeightSize } from '@/utils/constants'
import { Icon } from '@tookscan/components'
import { useAuth, useDrawer } from '@tookscan/hooks'
import clsx from 'clsx'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

import { useDevice } from '@/components/common/DeviceProvider'
import { useLogout } from '@tookscan/api'
import { Menu } from '.'

export const ClientHeader = () => {
  const pathname = usePathname()
  const { isMobile } = useDevice()
  const { open, close, isOpen } = useDrawer()

  const textSize = isMobile ? 'text-[12px]' : 'text-[14px]'
  const [menuOpen, setMenuOpen] = useState(false)

  const { username, isLogin } = useAuth()
  const { mutate: logoutMutate } = useLogout()
  const router = useRouter()

  const menuItems = [
    {
      label: '홈',
      href: '/',
    },
    {
      label: '서비스 소개',
      href: '/introduce',
    },
    {
      label: '스캔하기',
      href: '/apply',
    },
    ...(isLogin
      ? [
          {
            label: '내 정보',
            href: '/profile/user',
          },
        ]
      : []),
  ]
  const handleOpenMenu = () => {
    open(
      <div className="flex h-full flex-col px-5 pb-10 pt-5">
        <Menu menuItems={menuItems} />
      </div>
    )
  }

  const handlePrevPage = () => {
    router.back()
  }

  // 🌟 창 크기 변경 시 menuOpen 상태를 유지하도록 수정
  useEffect(() => {
    const handleResize = () => {
      if (menuOpen) {
        setMenuOpen(true) // 창 크기가 바뀌어도 닫히지 않도록 설정 유지
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [menuOpen])

  useEffect(() => {
    if (!isOpen) return
    close()
  }, [pathname])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    // 컴포넌트 언마운트 시 복구
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const noHeaderPath = ['/auth/join', '/apply']

  if (noHeaderPath.some((path) => pathname.includes(path)) && isMobile)
    return null

  const otherHeaderPath = [
    {
      path: '/auth/id/find',
      title: '아이디 찾기',
    },
    {
      path: '/auth/password/reset',
      title: '비밀번호 찾기',
    },
    {
      path: '/profile/user/edit/info',
      title: '내 정보 수정',
    },
    {
      path: '/profile/user/edit/account',
      title: '계정 정보 수정',
    },
  ]

  if (
    otherHeaderPath.some((path) => pathname.includes(path.path)) &&
    isMobile
  ) {
    return (
      <div className="z-50 lg:hidden">
        <div
          className={clsx(
            'flex w-full items-center',

            topHeightSize
          )}
        />
        <div
          className={clsx(
            'fixed left-0 top-0 z-50 flex w-full items-center justify-center border-b bg-white p-5',
            topHeightSize
          )}
        >
          <button type="button" onClick={handlePrevPage}>
            <Icon
              id="chevron-left"
              className="absolute left-5 top-1/2 size-6 -translate-y-1/2"
            />
          </button>
          <p className="h2 text-text-normal">
            {
              otherHeaderPath.find((path) => pathname.includes(path.path))
                ?.title
            }
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="z-50">
      {/* 헤더 높이만큼 공간 확보 */}
      <div
        className={clsx(
          'flex w-full items-center',

          topHeightSize
        )}
      />

      {/* 실제 헤더 박스 */}
      <div
        className={clsx(
          'fixed left-0 top-0 z-50 w-full bg-white will-change-transform',
          topHeightSize
        )}
      >
        <div
          className={clsx(
            'fixed w-full px-[0.8rem] lg:px-[1.5rem]',
            // 상대 위치로 설정해줘야 자식 absolute가 가운데 배치 가능
            'relative flex w-full items-center justify-between',
            topHeightSize,
            'bg-white text-black'
          )}
        >
          {/* ------------------------
              1) 왼쪽: 로고
          ------------------------ */}
          <Link className="focus:outline-none" href="/">
            <Icon
              id="blueLogo"
              className="text-blue-primary"
              width={80}
              height={33}
            />
          </Link>

          {/* ------------------------
              2) 중앙(absolute): 네비게이션
              md 이상일 때만 표시
          ------------------------ */}
          <nav className="btn1 absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 gap-[1.5rem] text-[0.875rem] lg:flex">
            <Link
              className="hover:text-blue-primary text-black"
              href="/introduce"
            >
              서비스 소개
            </Link>
            <Link
              className="hover:text-blue-primary text-black"
              href="introduce/pricing"
            >
              가격안내
            </Link>

            <Link className="hover:text-blue-primary text-black" href="/apply">
              스캔하기
            </Link>

            {isLogin && (
              <>
                <Link
                  className="hover:text-blue-primary text-black"
                  href="/profile/order"
                >
                  주문조회
                </Link>
                <Link
                  className="hover:text-blue-primary text-black"
                  href="/profile/user"
                >
                  내 정보
                </Link>
              </>
            )}
          </nav>

          {/* ------------------------
              3) 오른쪽: 로그인 / 로그아웃
          ------------------------ */}
          <div className={clsx('flex w-fit items-center gap-4', textSize)}>
            <div className="flex flex-row items-center gap-2">
              {isLogin && (
                <span className="text-blue-primary font-medium">
                  {username}{' '}
                  <span className="text-text-assistive font-semibold">
                    님
                  </span>{' '}
                </span>
              )}
              {isMobile ? (
                <button onClick={handleOpenMenu}>
                  <Icon
                    id="menu"
                    width={24}
                    height={24}
                    className="text-blue-primary hover:text-blue-primary flex items-center justify-center"
                  />
                </button>
              ) : isLogin ? (
                <button
                  onClick={() => logoutMutate()}
                  className="btn2 text-text-assistive ml-2"
                >
                  로그아웃
                </button>
              ) : (
                <Link href="/auth/login" className="btn2 text-blue-primary">
                  로그인
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
