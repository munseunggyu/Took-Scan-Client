'use client'

import { useDrawer } from '@tookscan/hooks/useDrawer'
import { Button } from '../Button'
import { Icon } from '../Icon'

export function DrawerExample() {
  const { open } = useDrawer()

  const handleOpenDrawer = () => {
    open(
      <div className="flex h-full flex-col">
        {/* 헤더 */}
        <div className="flex items-center justify-between border-b border-gray-200 p-4">
          <h2 className="h3 text-gray-900">메뉴</h2>
          <button
            onClick={() => useDrawer.getState().close()}
            className="rounded-lg p-2 hover:bg-gray-100"
          >
            <Icon id="close" className="h-5 w-5" />
          </button>
        </div>

        {/* 메뉴 아이템들 */}
        <div className="flex-1 overflow-y-auto p-4">
          <nav className="space-y-2">
            {[
              { label: '홈', icon: 'home' },
              { label: '주문 내역', icon: 'order' },
              { label: '내 정보', icon: 'profile' },
              { label: '설정', icon: 'setting' },
              { label: '고객 지원', icon: 'support' },
            ].map((item) => (
              <button
                key={item.label}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left hover:bg-gray-50"
              >
                <Icon id={item.icon} className="h-5 w-5 text-gray-500" />
                <span className="body1 text-gray-700">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* 푸터 */}
        <div className="border-t border-gray-200 p-4">
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => useDrawer.getState().close()}
          >
            닫기
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Button onClick={handleOpenDrawer} variant="primary">
      드로어 열기
    </Button>
  )
}
