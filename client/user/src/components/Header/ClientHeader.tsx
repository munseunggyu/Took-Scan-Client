'use client'

import { topHeightSize } from '@/utils/constants'
import { useLogout } from '@tookscan/api'
import { Icon } from '@tookscan/components'
import { useAuth, useIsMobile } from '@tookscan/hooks'
import clsx from 'clsx'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export const ClientHeader = () => {
  const pathname = usePathname()
  const { isLargeScreen } = useIsMobile()

  // ????
  const isMobile = !isLargeScreen
  const textSize = isMobile ? 'text-[12px]' : 'text-[14px]'
  const [menuOpen, setMenuOpen] = useState(false)

  const { username, isLogin } = useAuth()
  const router = useRouter()

  const handlePrevPage = () => {
    router.back()
  }

  const { mutate: logoutMutate } = useLogout()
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

  if (noHeaderPath.some((path) => pathname.includes(path))) return null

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

  if (otherHeaderPath.some((path) => pathname.includes(path.path))) {
    return (
      <div className="z-50">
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
            <Link className="hover:text-blue-primary text-black" href="/price">
              가격안내
            </Link>

            <Link className="hover:text-blue-primary text-black" href="/apply">
              스캔하기
            </Link>

            {isLogin && (
              <Link
                className="hover:text-blue-primary text-black"
                href="/profile/order"
              >
                주문조회
              </Link>
            )}
          </nav>

          {/* ------------------------
              3) 오른쪽: 로그인 / 로그아웃
          ------------------------ */}
          <div className={clsx('flex w-fit items-center gap-4', textSize)}>
            {!isLogin ? (
              <>
                <button
                  className="flex items-center justify-center lg:hidden"
                  onClick={() => setMenuOpen(true)}
                >
                  <Icon
                    id="menu"
                    width={24}
                    height={24}
                    className="text-blue-primary hover:text-blue-primary flex items-center justify-center"
                  />
                </button>
              </>
            ) : (
              <div className="flex flex-row items-center gap-2">
                <span className="text-blue-primary">{username}</span>
                <span className="hidden text-black lg:flex">|</span>
                <Link
                  className="hover:text-blue-primary hidden text-black lg:flex"
                  href="/profile/user"
                >
                  마이페이지
                </Link>
                <button
                  className="hover:text-blue-primary hidden text-black lg:flex"
                  onClick={() => logoutMutate()}
                >
                  로그아웃
                </button>
                <button className="lg:hidden" onClick={() => setMenuOpen(true)}>
                  <Icon
                    id="menu"
                    width={24}
                    height={24}
                    className="text-blue-primary hover:text-blue-primary"
                  />
                </button>
              </div>
            )}
          </div>
          {menuOpen && (
            <div className="fixed left-0 top-0 z-50 h-full w-screen">
              {/* 배경 (클릭 시 메뉴 닫힘) */}
              <div
                className="relative flex h-screen w-screen flex-col items-center justify-start bg-white"
                onClick={() => setMenuOpen(false)}
              >
                {/* 닫기 버튼 */}
                <button
                  onClick={() => setMenuOpen(false)}
                  className="z-40 mb-8 flex w-full items-center justify-end p-4"
                >
                  <Icon
                    id="close"
                    width={30}
                    height={30}
                    className="hover:text-blue-primary text-black"
                  />
                </button>

                {/* 메뉴 리스트 */}
                {!isLogin ? (
                  <div className="flex w-full flex-col items-center justify-center gap-6 text-black">
                    <button
                      className="text-blue-primary w-full py-4 text-center"
                      onClick={() => {
                        router.push('/auth/login')
                        setMenuOpen(false)
                      }}
                    >
                      로그인
                    </button>
                    <div className="w-4/5 border-t border-gray-400"></div>

                    <button
                      className="hover:text-blue-primary w-full py-4 text-center"
                      onClick={() => {
                        router.push('/introduce')
                        setMenuOpen(false)
                      }}
                    >
                      서비스 소개
                    </button>
                    <div className="w-4/5 border-t border-gray-400"></div>

                    <button
                      className="hover:text-blue-primary w-full py-4 text-center"
                      onClick={() => {
                        router.push('/apply')
                        setMenuOpen(false)
                      }}
                    >
                      스캔하기
                    </button>

                    <div className="w-4/5 border-t border-gray-400"></div>

                    <button
                      className="hover:text-blue-primary w-full py-4 text-center"
                      onClick={() => {
                        router.push('/price')
                        setMenuOpen(false)
                      }}
                    >
                      가격안내
                    </button>
                  </div>
                ) : (
                  <div className="flex w-full flex-col items-center justify-center gap-6 text-black">
                    <Link
                      className="hover:text-blue-primary w-full py-4 text-center"
                      href="/profile/user"
                    >
                      마이페이지
                    </Link>
                    <div className="w-4/5 border-t border-gray-400"></div>
                    <Link
                      className="hover:text-blue-primary w-full py-4 text-center"
                      href="/profile/order"
                    >
                      주문목록
                    </Link>
                    <div className="w-4/5 border-t border-gray-400"></div>

                    <Link
                      className="hover:text-blue-primary w-full py-4 text-center"
                      href="/introduce"
                      onClick={() => {
                        setMenuOpen(false)
                      }}
                    >
                      서비스 소개
                    </Link>
                    <div className="w-4/5 border-t border-gray-400"></div>

                    <Link
                      className="hover:text-blue-primary w-full py-4 text-center"
                      href="/apply"
                      onClick={() => {
                        setMenuOpen(false)
                      }}
                    >
                      스캔하기
                    </Link>

                    <div className="w-4/5 border-t border-gray-400"></div>

                    <Link
                      className="hover:text-blue-primary w-full py-4 text-center"
                      href="/price"
                      onClick={() => {
                        setMenuOpen(false)
                      }}
                    >
                      가격안내
                    </Link>
                    <div className="w-4/5 border-t border-gray-400"></div>

                    <button
                      className="hover:text-blue-primary w-full py-4 text-center"
                      onClick={() => logoutMutate()}
                    >
                      로그아웃
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
