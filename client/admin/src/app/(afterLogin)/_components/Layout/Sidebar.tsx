'use client'

import { useLogout } from '@tookscan/api'
import { Icon } from '@tookscan/components'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const menuItems = [
  { name: '홈', path: '/', hasSubmenu: false },
  {
    name: '고객목록',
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
  { name: '쿠폰목록', path: '/policy', hasSubmenu: false },
  {
    name: '시스템 관리',
    path: '/system',
    hasSubmenu: false,
    subItems: [
      { name: '워터마킹', path: '/system/dummy-watermark' },
      { name: '비밀번호 변경', path: '/system/dummy-password' },
    ],
  },
]

export const Sidebar = () => {
  const pathname = usePathname()

  const { mutate: logoutMutate } = useLogout()
  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({})

  const isMenuActive = (menuPath: string) => {
    return menuPath === '/'
      ? pathname === menuPath
      : pathname.startsWith(menuPath)
  }

  const handleMenuClick = (menu: (typeof menuItems)[number]) => {
    if (menu.subItems) {
      setOpenMenus((prev) => ({
        ...prev,
        [menu.name]: !prev[menu.name],
      }))
    }
  }

  const shouldOpen = (menu: {
    name: string
    path: string
    hasSubmenu: boolean
    subItems?: { name: string; path: string }[]
  }) => {
    if (menu.name === '시스템 관리' && pathname.startsWith('/system'))
      return true
    return openMenus[menu.name] || false
  }

  return (
    <aside className="relative flex h-screen w-[220px] flex-col bg-white px-4 py-8 shadow-md">
      <nav className="flex flex-col gap-8 pt-[7rem]">
        {menuItems.map((menu) => {
          const active = isMenuActive(menu.path)
          const isOpen = shouldOpen(menu)
          const isSystemMenu = menu.name === '시스템 관리'
          return (
            <div key={menu.path + menu.name} className="flex flex-col gap-3">
              <div className="relative flex items-center">
                {isSystemMenu ? (
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMenus((prev) => ({
                        ...prev,
                        [menu.name]: !isOpen,
                      }))
                    }
                    className={`flex w-full items-center justify-between gap-3 rounded-md py-2 text-left font-bold ${isOpen ? 'text-blue-primary' : 'text-text-assistive'}`}
                  >
                    <span>{menu.name}</span>
                    <Icon
                      id="chevron-down"
                      width={18}
                      height={18}
                      className={`${isOpen ? 'text-blue-primary rotate-180' : 'text-text-assistive'} transition-transform`}
                    />
                  </button>
                ) : (
                  <Link
                    href={menu.path}
                    className={`flex flex-1 items-center gap-3 rounded-md py-2 font-bold ${active ? 'text-blue-primary' : 'text-text-assistive'}`}
                  >
                    <span>{menu.name}</span>
                  </Link>
                )}
                {active && (
                  <div className="bg-blue-primary absolute -right-4 top-0 h-full w-1"></div>
                )}
              </div>
              {menu.subItems && isOpen && (
                <div className="flex flex-col gap-3 pl-10">
                  {menu.subItems.map((sub) => {
                    const isActive = pathname === sub.path
                    const colorClass = isActive
                      ? 'text-blue-primary'
                      : 'text-gray-400'
                    return (
                      <Link
                        key={sub.path + sub.name}
                        href={sub.path}
                        className={`flex items-center gap-2 rounded-md py-2 font-bold ${colorClass}`}
                      >
                        <Icon
                          id="arrow-left"
                          width={18}
                          height={18}
                          className={colorClass}
                        />
                        <span>{sub.name}</span>
                      </Link>
                    )
                  })}
                </div>
              )}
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
