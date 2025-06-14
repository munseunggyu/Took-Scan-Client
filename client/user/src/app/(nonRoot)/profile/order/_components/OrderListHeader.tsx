'use client'
import type { GetOrderStatusCount } from '@/api'
import Image from 'next/image'

interface Props {
  statusCount: GetOrderStatusCount
}

export const OrderListHeader = ({ statusCount }: Props) => {
  return (
    <div className="bg-white px-6 pb-4 pt-8">
      <h1 className="title2 mb-8">주문 목록</h1>
      <ul className="mt-2 flex list-none flex-row justify-between gap-2 p-2.5">
        <li className="flex items-center gap-2">
          <Image
            src="/images/scan-waiting.png"
            alt="스캔대기"
            width={40}
            height={40}
          />
          <div className="flex flex-col">
            <span className="caption1 text-text-normal">스캔대기</span>
            <span className="h3">{statusCount.scan_waiting}</span>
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
            <span className="caption1 text-text-normal">스캔중</span>
            <span className="h3 text-blue-primary">
              {statusCount.scan_in_progress}
            </span>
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
            <span className="caption1 text-text-normal">스캔완료</span>
            <span className="h3 text-success-dark">
              {statusCount.scan_completed}
            </span>
          </div>
        </li>
      </ul>
    </div>
  )
}
