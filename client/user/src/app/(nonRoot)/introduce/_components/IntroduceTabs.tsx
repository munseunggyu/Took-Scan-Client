'use client'

import { useIsMobile } from '@tookscan/hooks'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const tabs = [
  { path: '/introduce', name: '서비스 소개' },
  { path: '/introduce/howToUse', name: '이용 방법' },
  { path: '/introduce/precautions', name: '유의 사항' },
  { path: '/introduce/faq', name: '자주묻는질문' },
]

export const IntroduceTabs = () => {
  const pathname = usePathname()
  const { isLargeScreen } = useIsMobile()
  const isMobile = !isLargeScreen

  return (
    <nav className="z-10 w-full bg-white">
      <div className="w-full overflow-x-auto border-b-[1px] border-b-gray-200 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="relative mx-auto flex w-full items-center justify-start sm:justify-around">
          {tabs.map((tab) => {
            const isActive = pathname === tab.path
            return (
              <Link
                href={tab.path}
                key={tab.path}
                className="relative flex-shrink-0 px-6 py-4 text-center"
              >
                <span
                  className={`h2 whitespace-nowrap ${isActive ? 'font-bold text-blue-500' : 'text-gray-400'} `}
                >
                  {tab.name}
                </span>
                {isActive && (
                  <div className="absolute bottom-[-1px] left-0 h-[3px] w-full bg-blue-500" />
                )}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
