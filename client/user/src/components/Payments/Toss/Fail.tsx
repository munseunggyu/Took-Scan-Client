'use client'

import { Button, Icon } from '@tookscan/components'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

export default function FailPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const route = pathname.startsWith('/profile/order')
    ? '/profile/order'
    : pathname.startsWith('/guest/order/list')
      ? '/guest/order/check'
      : '/'

  return (
    <div className="result wrapper">
      <div className="flex flex-col items-center justify-center gap-4">
        <Icon id="close" className="text-error" width={48} height={48} />
        <h2 className="text-2xl font-bold">결제를 실패했습니다 😢</h2>

        <div className="flex items-center justify-between">
          <span className="font-medium">{searchParams.get('message')}</span>
        </div>
      </div>
      <hr className="border-t-1 my-6" />
      <Button
        className="w-full"
        size="md"
        variant="primary"
        onClick={() => router.push(`${route}}`)}
      >
        돌아가기
      </Button>
    </div>
  )
}
