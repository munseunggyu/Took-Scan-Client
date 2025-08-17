import { Icon, Tag } from '@tookscan/components'
import type { OrderStatus } from '@tookscan/types'
import clsx from 'clsx'
import Link from 'next/link'
import { useQueryClient } from '@tanstack/react-query'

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
  const queryClient = useQueryClient()

  // 특별한 상태들에 대한 URL 생성
  const getHref = () => {
    if (!status) {
      // A/S 접수 버튼인 경우 (iconId가 'tools'인 경우)
      if (iconId === 'tools') {
        return '/orders/list?is_as_in_progress=true'
      }
      return '/orders/list'
    }

    // if (status === 'ALL_COMPLETED') {
    //   return '/orders/list?order-status=completed'
    // }

    if (status === 'CANCEL') {
      return '/orders/list?order-status=CANCEL'
    }

    return `/orders/list?order-status=${status}`
  }

  const handleClick = () => {
    // 윈도우 호환성을 위해 모든 관련 쿼리 무효화
    queryClient.invalidateQueries({ queryKey: ['orders'] })
    queryClient.invalidateQueries({ queryKey: ['orderBriefs'] })
    queryClient.invalidateQueries({ queryKey: ['customers'] })
    queryClient.invalidateQueries({ queryKey: ['statistics'] })
    // 추가적인 무효화로 윈도우 환경에서의 문제 해결
    queryClient.invalidateQueries({ queryKey: ['orders', 'list'] })
    queryClient.invalidateQueries({ queryKey: ['orders', 'overviews'] })
  }

  return (
    <Link
      href={getHref()}
      onClick={handleClick}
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
