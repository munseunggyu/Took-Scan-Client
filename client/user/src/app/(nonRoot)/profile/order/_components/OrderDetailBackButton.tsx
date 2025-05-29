import { Icon } from '@tookscan/components'
import Link from 'next/link'

interface BackButtonProps {
  href: string
  title: string
}

export default function OrderDetailBackButton({
  href,
  title,
}: BackButtonProps) {
  return (
    <div className="px-6 pt-8">
      <button
        type="button"
        className="flex h-[38px] items-center justify-center"
      >
        <Link href={href} className="flex items-center gap-2">
          <Icon
            id="arrow"
            className="text-blue-primary h-4 w-4 rotate-90 transition-transform"
          />
          <span className="text-blue-primary btn2">이전</span>
        </Link>
      </button>

      <h1 className="text-text-normal text-2xl font-bold">{title}</h1>
    </div>
  )
}
