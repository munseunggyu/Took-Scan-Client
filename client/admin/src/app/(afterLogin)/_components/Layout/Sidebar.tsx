'use client'
import adminLogin from '@/assets/images/adminLogin.svg'
import { Icon } from '@tookscan/components'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRef, useState } from 'react'

const menuItems = [
  { name: '홈', path: '/', hasSubmenu: false },
  {
    name: '고객관리',
    path: '/customers',
    hasSubmenu: true,
    subItems: [
      { name: '사용자 목록', path: '/customers/customersList' },
      { name: '카카오톡 보내기', path: '/customers/sendKakao' },
    ],
  },
  {
    name: '주문관리',
    path: '/orders',
    hasSubmenu: true,
    subItems: [
      { name: '업체 도착 확인', path: '/orders/arrival' },
      { name: '주문 목록', path: '/orders/list' },
    ],
  },
  {
    name: '배송관리',
    path: '/delivery',
    hasSubmenu: true,
    subItems: [
      { name: '복원작업', path: '/delivery/restoration' },
      { name: '운송장 등록', path: '/delivery/tracking' },
    ],
  },
  { name: '약관관리', path: '/policy', hasSubmenu: false },
  { name: '시스템 설정', path: '/system', hasSubmenu: false },
]

export const Sidebar = () => {
  const pathname = usePathname()
  const [sidebarWidth, setSidebarWidth] = useState(220)
  const sidebarRef = useRef<HTMLDivElement>(null)
  const handleRef = useRef<HTMLDivElement>(null)

  const isMenuActive = (menuPath: string) => {
    return menuPath === '/'
      ? pathname === menuPath
      : pathname.startsWith(menuPath)
  }

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.preventDefault()
    const startX = e.clientX
    const startWidth = sidebarWidth

    const handleMouseMove = (ev: MouseEvent) => {
      const newWidth = startWidth + (ev.clientX - startX)
      setSidebarWidth(Math.max(80, Math.min(newWidth, 220)))
    }
    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
  }

  const isCollapsed = sidebarWidth < 150

  return (
    <aside
      ref={sidebarRef}
      className="relative flex h-screen flex-col bg-white px-4 py-8 shadow-md"
      style={{ width: sidebarWidth }}
    >
      <nav className="mt-[7rem] flex flex-col gap-8">
        {menuItems.map((menu) => {
          const active = isMenuActive(menu.path)
          return (
            <div key={menu.path} className="flex flex-col gap-3">
              <div className="relative">
                <Link
                  href={
                    menu.hasSubmenu && menu.subItems
                      ? menu.subItems[0].path
                      : menu.path
                  }
                  className={`flex ${isCollapsed ? 'flex-col items-center' : 'items-center gap-3'} rounded-md py-2 font-bold ${
                    active ? 'text-blue-primary' : 'text-text-assistive'
                  }`}
                >
                  <span
                    className={
                      active ? 'text-blue-primary' : 'text-text-assistive'
                    }
                  >
                    <Icon id="sideMenu" width={18} height={18} />
                  </span>
                  {isCollapsed ? (
                    <span className="text-[10px]">{menu.name}</span>
                  ) : (
                    <span>{menu.name}</span>
                  )}
                </Link>
                {!isCollapsed && active && (
                  <div className="absolute -right-4 top-0 h-full w-1 bg-blue-primary"></div>
                )}
              </div>
              {!isCollapsed && menu.hasSubmenu && active && (
                <div className="flex flex-col gap-3 pl-10">
                  {menu.subItems?.map((sub) => (
                    <Link
                      key={sub.path}
                      href={sub.path}
                      className={`block rounded-md py-2 font-bold ${
                        pathname === sub.path
                          ? 'text-blue-primary'
                          : 'text-text-assistive'
                      }`}
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-6 pb-6">
        <Link href="/">
          <div className="flex items-center gap-2 rounded-md py-2 font-bold text-blue-primary">
            <Image src={adminLogin} alt="Admin Login" width={18} height={18} />
            <span className="py-2">로그인</span>
          </div>
        </Link>
      </div>
      <div
        ref={handleRef}
        className="absolute right-0 top-0 h-full w-2 cursor-ew-resize select-none"
        onMouseDown={handleMouseDown}
      ></div>
    </aside>
  )
}
