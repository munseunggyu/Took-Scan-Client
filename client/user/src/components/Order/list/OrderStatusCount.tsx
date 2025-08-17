import type { GetOrderStatusCount } from '@/api'
import Image from 'next/image'

interface Props {
  statusCount: GetOrderStatusCount
}

export const OrderStatusCount = ({ statusCount }: Props) => {
  return (
    <ul className="flex list-none flex-row justify-between gap-2 p-0">
      <li className="flex items-center gap-2">
        <Image
          src="/images/scan-waiting.svg"
          alt="스캔대기"
          width={36}
          height={36}
        />
        <div className="flex flex-col">
          <span className="caption2 text-text-normal">스캔대기</span>
          <span className="h3">{statusCount.scan_waiting}</span>
        </div>
      </li>
      <li className="bg-black-100 h-[36px] w-[1px]"></li>
      <li className="flex items-center gap-2">
        <Image
          src="/images/scan-progressing.svg"
          alt="스캔중"
          width={36}
          height={36}
        />
        <div className="flex flex-col">
          <span className="caption2 text-text-normal">스캔중</span>
          <span className="h3 text-blue-primary">
            {statusCount.scan_in_progress}
          </span>
        </div>
      </li>
      <li className="bg-black-100 h-[36px] w-[1px]"></li>
      <li className="flex items-center gap-2">
        <Image
          src="/images/scan-completed.svg"
          alt="스캔완료"
          width={36}
          height={36}
        />
        <div className="flex flex-col">
          <span className="caption2 text-text-normal">스캔완료</span>
          <span className="h3 text-success-dark">
            {statusCount.scan_completed}
          </span>
        </div>
      </li>
    </ul>
  )
}
