'use client'

import { Header } from '@/components'
import type { LayoutProps } from '@/types'
import { usePathname } from 'next/navigation'
import { Suspense } from 'react'
import { Sidebar } from './Sidebar'

export const CommonLayout = ({ children }: LayoutProps) => {
  const pathname = usePathname()

  let headerTitle = ''
  let headerCategory: string | undefined = undefined

  if (pathname.startsWith('/orders')) {
    headerCategory = '주문관리'
    if (pathname === '/orders/arrival') {
      headerTitle = '업체 도착 확인'
    } else if (pathname === '/orders/list') {
      headerTitle = '주문 목록'
    } else {
      headerTitle = '주문관리'
    }
  } else if (pathname.startsWith('/delivery')) {
    headerCategory = '배송관리'
    if (pathname === '/delivery/restoration') {
      headerTitle = '복원작업'
    } else if (pathname === '/delivery/tracking') {
      headerTitle = '운송장 등록'
    } else {
      headerTitle = '배송관리'
    }
  } else if (pathname === '/') {
    headerTitle = '홈'
  } else if (pathname.startsWith('/customers')) {
    headerTitle = '회원 정보 상세'
    if (pathname === '/customers/customersList') {
      headerTitle = '사용자 목록'
    } else if (pathname === '/customers/Kakao') {
      headerTitle = '카카오톡 보내기'
    }
  } else if (pathname.startsWith('/policy')) {
    headerTitle = '약관관리'
  } else if (pathname.startsWith('/system')) {
    headerTitle = '시스템 설정'
  } else {
    headerTitle = 'Admin'
  }

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="bg-blue-secondary flex max-h-screen w-full flex-row overflow-hidden">
        <Sidebar />
        <main className="flex flex-1 flex-col gap-4 overflow-auto px-12 py-16">
          <Header title={headerTitle} category={headerCategory} />
          {children}
        </main>
      </div>
    </Suspense>
  )
}
