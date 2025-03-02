'use client'
import { Icon } from '@tookscan/components'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// TODO: 메뉴 아이템에 따라 아이콘 색상 변경, 지금 아이콘이 안보이고 있음
// TODO: 헤더에 현재 페이지 출력 필요, 주무노간리/배송관리는 보이지만, 하위 페이지 이름이 안보임
const menuItems = [
  { name: '홈', path: '/', hasSubmenu: false },
  { name: '고객관리', path: '/customers', hasSubmenu: false },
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

  const isMenuActive = (menuPath: string) => {
    return menuPath === '/'
      ? pathname === menuPath
      : pathname.startsWith(menuPath)
  }

  return (
    <aside className="flex h-screen w-[240px] flex-col bg-white px-6 py-8 shadow-md">
      <nav className="mt-[7rem] space-y-8">
        {menuItems.map((menu) => {
          const active = isMenuActive(menu.path)
          return (
            <div key={menu.path} className="space-y-3">
              <div className="relative">
                <Link
                  href={
                    menu.hasSubmenu && menu.subItems
                      ? menu.subItems[0].path
                      : menu.path
                  }
                  className={`flex items-center gap-3 rounded-md py-2 font-bold ${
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
                  <span className="ml-2">{menu.name}</span>
                </Link>
                {active && (
                  <div className="absolute right-0 top-0 h-full w-1 bg-blue-primary"></div>
                )}
              </div>

              {menu.hasSubmenu && active && (
                <div className="mt-1 space-y-3 pl-10">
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
    </aside>
  )
}
