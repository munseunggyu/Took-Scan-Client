import { Icon, Tag } from '@tookscan/components'
import type { OrderStatus } from '@tookscan/types'
import clsx from 'clsx'
import Link from 'next/link'

interface WorkStatusButtonProps {
  iconId: string
  alert?: number
  children: React.ReactNode
  status: OrderStatus | null
}

export const WorkStatusButton = ({
  iconId,
  alert = 0,
  children,
  status,
}: WorkStatusButtonProps) => {
  return (
    <Link
      href={`/orders/list${status ? `?order-status=${status}` : ''}`}
      className="hover:bg-blue-pressed relative flex w-24 flex-col items-center justify-center gap-3 rounded-2xl p-4 transition-colors duration-300"
    >
      <Icon
        id={iconId}
        width={26}
        height={26}
        className={clsx(
          iconId === 'error-circle' || iconId === 'tools'
            ? 'text-error'
            : 'text-blue-primary'
        )}
      />
      <span className="btn2">{children}</span>
      <Tag
        size="sm"
        variant="secondary"
        type="default"
        className="bg-error absolute -right-1.5 -top-2 flex rounded-full p-0 text-white"
      >
        {alert}
      </Tag>
    </Link>
  )
}
