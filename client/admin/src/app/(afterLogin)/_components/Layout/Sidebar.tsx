'use client'

import { useMutation } from '@tanstack/react-query'
import { logout } from '@tookscan/api'
import { Icon } from '@tookscan/components'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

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

  const { mutate: logoutMutate } = useMutation({
    mutationFn: logout,
    onError: (err) => {
      alert(err.message)
    },
  })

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
            <div key={menu.path} className="flex flex-col gap-3">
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
                  <Icon
                    id="sideMenu"
                    width={18}
                    height={18}
                    className={
                      active ? 'text-blue-primary' : 'text-text-assistive'
                    }
                  />
                  <span>{menu.name}</span>
                </Link>
                {active && (
                  <div className="bg-blue-primary absolute -right-4 top-0 h-full w-1"></div>
                )}
              </div>
              {menu.hasSubmenu && active && (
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
