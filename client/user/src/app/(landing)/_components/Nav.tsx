import clsx from 'clsx'

interface NavBarProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export const Nav = ({ activeTab, onTabChange }: NavBarProps) => {
  const navItems = [
    { label: '툭스캔은?', href: 'home' },
    { label: '이용방법', href: 'howToUse' },
    { label: '가격안내', href: 'pricing' },
  ]

  return (
    <nav className="h1 flex h-[4rem] items-center justify-center space-x-[1rem] bg-black text-white lg:h-[7rem] lg:space-x-[1.5rem]">
      {navItems.map(({ label, href }) => (
        <button
          key={href}
          onClick={() => onTabChange(href)}
          className={clsx(
            'hover:text-blue-primary hover:after:bg-blue-primary relative px-4 py-2 transition-colors duration-300 after:absolute after:bottom-[-0.7rem] after:left-0 after:h-[4px] after:w-full lg:after:bottom-[-1.8rem]',
            activeTab === href
              ? 'text-blue-primary after:bg-blue-primary'
              : 'text-white after:bg-transparent'
          )}
        >
          {label}
        </button>
      ))}
    </nav>
  )
}
