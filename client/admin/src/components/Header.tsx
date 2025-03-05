'use client'
import { Icon } from '@tookscan/components'

interface HeaderProps {
  title: string
  category?: string
  onBack?: () => void
}

export const Header = ({ title, category, onBack }: HeaderProps) => {
  return (
    <div className="flex h-[6.25rem] items-center rounded-lg bg-white py-5 pl-6 shadow">
      {/* 뒤로가기 버튼이 있는 경우 */}
      {onBack ? (
        <div className="flex items-center gap-0.5">
          <button
            onClick={onBack}
            className="rounded-lg px-2 py-1 text-lg font-bold transition hover:bg-gray-100"
          >
            <Icon id="backArrow" width={14} height={14} />
          </button>
          <h1 className="text-lg font-bold">{title}</h1>
        </div>
      ) : (
        <div className="flex flex-col gap-0.5">
          {/* 카테고리가 있는 경우 (서브 헤더) */}
          {category && (
            <p className="text-sm font-bold text-blue-primary">{category}</p>
          )}
          <h1 className="text-lg font-bold">{title}</h1>
        </div>
      )}
    </div>
  )
}
