'use client'

import type { LayoutProps } from '@/types'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Suspense } from 'react'
import { Sidebar } from './Sidebar'

// breadcrumb 아이템 타입
interface BreadcrumbItem {
  name: string
  path?: string
  isActive: boolean
}

export const CommonLayout = ({ children }: LayoutProps) => {
  const pathname = usePathname()

  // breadcrumb 생성 함수
  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    const breadcrumbs: BreadcrumbItem[] = [
      { name: '홈', path: '/', isActive: pathname === '/' },
    ]

    // 주문 관련 페이지
    if (pathname.startsWith('/orders')) {
      breadcrumbs.push({
        name: '주문목록',
        path: '/orders/list',
        isActive: pathname === '/orders/list',
      })

      // 주문 상세 페이지
      if (pathname.match(/^\/orders\/list\/[\w-]+$/)) {
        breadcrumbs.push({
          name: '주문정보상세',
          isActive: true,
        })
      }
    }

    // 회원 관련 페이지
    if (pathname.startsWith('/customers')) {
      breadcrumbs.push({
        name: '회원목록',
        path: '/customers/customersList',
        isActive: pathname === '/customers/customersList',
      })

      // 회원 상세 페이지 - 나중에 구현
    }

    // 공지사항 관련 페이지
    if (pathname.startsWith('/notices')) {
      breadcrumbs.push({
        name: '공지 목록',
        path: '/notices',
        isActive: pathname === '/notices',
      })

      // 공지사항 등록 페이지
      if (pathname === '/notices/add') {
        breadcrumbs.push({
          name: '공지사항',
          isActive: true,
        })
      }
    }

    if (pathname.startsWith('/coupons')) {
      breadcrumbs.push({
        name: '쿠폰 목록',
        path: '/coupons',
        isActive: pathname === '/coupons',
      })
    }
    return breadcrumbs
  }

  // 페이지 제목 생성 함수
  const generatePageTitle = (): string => {
    if (pathname === '/') return '홈'
    if (pathname === '/orders/list') return '주문목록'
    if (pathname.match(/^\/orders\/list\/[\w-]+$/)) return '주문정보상세'
    if (pathname === '/customers/customersList') return '회원목록'
    if (pathname === '/notices') return '공지사항'
    if (pathname === '/notices/add') return '공지사항'
    // 회원 상세 페이지 - 나중에 구현

    if (pathname.startsWith('/orders')) {
      if (pathname === '/orders/arrival') return '업체 도착 확인'
      return '주문관리'
    } else if (pathname.startsWith('/delivery')) {
      if (pathname === '/delivery/restoration') return '복원작업'
      if (pathname === '/delivery/tracking') return '운송장 등록'
      return '배송관리'
    } else if (pathname.startsWith('/customers')) {
      if (pathname === '/customers/Kakao') return '카카오톡 보내기'
      return '회원관리'
    } else if (pathname.startsWith('/notices')) {
      return '공지사항'
    } else if (pathname.startsWith('/policy')) {
      return '약관관리'
    } else if (pathname.startsWith('/system')) {
      return '시스템 설정'
    } else if (pathname.startsWith('/coupons')) {
      return '쿠폰 목록'
    }

    return 'Admin'
  }

  const breadcrumbs = generateBreadcrumbs()
  const pageTitle = generatePageTitle()
  const isWide =
    pathname === '/orders/list' || pathname === '/customers/customersList'
  const breadcrumbsContainerClass = isWide
    ? 'mx-auto flex w-full flex-col rounded-lg bg-white p-6 shadow-sm'
    : 'mx-auto flex w-full max-w-7xl flex-col rounded-lg bg-white p-6 shadow-sm'

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="bg-blue-secondary flex max-h-screen w-full flex-row overflow-hidden">
        <Sidebar />
        <main className="flex flex-1 flex-col gap-4 overflow-auto px-12 py-16">
          {/* White Container with Breadcrumb and Page Title - Hide on Home page */}
          {pathname !== '/' && (
            <div className={breadcrumbsContainerClass}>
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-sm">
                {breadcrumbs.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    {index > 0 && <span className="text-gray-400">&gt;</span>}
                    {item.path ? (
                      <Link
                        href={item.path}
                        className={`hover:text-blue-primary ${
                          item.isActive ? 'text-blue-primary' : 'text-gray-400'
                        }`}
                      >
                        {item.name}
                      </Link>
                    ) : (
                      <span
                        className={
                          item.isActive ? 'text-blue-primary' : 'text-gray-400'
                        }
                      >
                        {item.name}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Page Title */}
              <h1 className="mt-2 text-2xl font-bold text-gray-900">
                {pageTitle}
              </h1>
            </div>
          )}

          {children}
        </main>
      </div>
    </Suspense>
  )
}
