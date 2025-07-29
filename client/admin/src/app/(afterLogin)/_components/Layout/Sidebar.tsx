'use client'

import { useLogout } from '@tookscan/api'
import { Icon } from '@tookscan/components'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const menuItems = [
  { name: '홈', path: '/', hasSubmenu: false },
  {
    name: '회원목록',
    path: '/customers/customersList',
    hasSubmenu: true,
  },
  {
    name: '주문목록',
    path: '/orders/list',
    hasSubmenu: true,
  },
  {
    name: '공지목록',
    path: '/notices', // 고유 path로 변경
    hasSubmenu: true,
  },
  { name: '쿠폰목록', path: '/coupons', hasSubmenu: false },
  { name: '시스템 관리', path: '/system', hasSubmenu: false },
]

export const Sidebar = () => {
  const pathname = usePathname()

  const { mutate: logoutMutate } = useLogout()

  const isMenuActive = (menuPath: string) => {
    return menuPath === '/'
      ? pathname === menuPath
      : pathname.startsWith(menuPath)
  }

  return (
    <aside className="relative flex h-screen w-[220px] flex-col bg-white px-4 py-8 shadow-md">
      <nav className="flex flex-col gap-8 pt-[7rem]">
        {menuItems.map((menu) => {
          const active = isMenuActive(menu.path)
          return (
            <div key={menu.path + menu.name} className="flex flex-col gap-3">
              <div className="relative flex items-center">
                <Link
                  href={menu.path}
                  className={`flex flex-1 items-center gap-3 rounded-md py-2 font-bold ${active ? 'text-blue-primary' : 'text-text-assistive'}`}
                >
                  <span>{menu.name}</span>
                </Link>

                {active && (
                  <div className="bg-blue-primary absolute -right-4 top-0 h-full w-1"></div>
                )}
              </div>
            </div>
          )
        })}
      </nav>

      <div className="mt-auto flex flex-col pb-6">
        <Link href="/auth/login" onClick={() => logoutMutate()}>
          <div className="text-error flex items-center gap-3 rounded-md py-2 font-bold">
            <Icon id="user" width={16} height={16} />
            <span>로그아웃</span>
          </div>
        </Link>
      </div>
    </aside>
  )
}
