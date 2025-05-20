'use client'
import type { GetOrderStatusCount } from '@/types'
import { Icon } from '@tookscan/components'
import clsx from 'clsx'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

interface Props {
  statusCount: GetOrderStatusCount
}

export const OrderListHeader = ({ statusCount }: Props) => {
  const router = useRouter()
  return (
    <div className="bg-white px-6 pb-4 pt-8">
      <button
        className={clsx('text-blue-primary flex items-center py-2.5')}
        onClick={() => router.back()}
      >
        <Icon
          id="arrow"
          className={clsx('ml-auto rotate-90 transition-transform', 'h-4 w-4')}
        />{' '}
        <span className="btn2">이전</span>
      </button>
      <h1 className="title2 mb-8">주문 목록</h1>
      <ul className="flex list-none flex-row justify-between gap-2 p-0">
        <li className="flex items-center gap-2">
          <Image
            src="/images/scan-waiting.png"
            alt="스캔대기"
            width={40}
            height={40}
          />
          <div className="flex flex-col">
            <span className="caption1 text-text-alternative">스캔대기</span>
            <span className="h2">{statusCount.scan_waiting}</span>
          </div>
        </li>
        <li className="bg-black-100 h-[40px] w-[1px]"></li>
        <li className="flex items-center gap-2">
          <Image
            src="/images/scan-progressing.png"
            alt="스캔중"
            width={40}
            height={40}
          />
          <div className="flex flex-col">
            <span className="caption1 text-text-alternative">스캔중</span>
            <span className="h2">{statusCount.scan_in_progress}</span>
          </div>
        </li>
        <li className="bg-black-100 h-[40px] w-[1px]"></li>
        <li className="flex items-center gap-2">
          <Image
            src="/images/scan-completed.png"
            alt="스캔완료"
            width={40}
            height={40}
          />
          <div className="flex flex-col">
            <span className="caption1 text-text-alternative">스캔완료</span>
            <span className="h2">{statusCount.scan_completed}</span>
          </div>
        </li>
      </ul>
    </div>
  )
}
