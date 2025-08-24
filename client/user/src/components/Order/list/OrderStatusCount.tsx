import type { GetOrderStatusCount } from '@/api'
import { useDevice } from '@/components/common/DeviceProvider'
import Image from 'next/image'

interface Props {
  statusCount: GetOrderStatusCount
}

export const OrderStatusCount = ({ statusCount }: Props) => {
  const { isMobile } = useDevice()
  const imageSize = isMobile ? 36 : 66
  return (
    <ul className="flex list-none flex-row justify-between gap-2 p-0">
      <li className="flex items-center gap-2">
        <Image
          src="/images/scan-waiting.svg"
          alt="스캔대기"
          width={imageSize}
          height={imageSize}
        />
        <div className="flex flex-col">
          <span className="caption2 lg:h3 text-text-normal">스캔대기</span>
          <span className="h3 lg:title2">{statusCount.scan_waiting}</span>
        </div>
      </li>
      <li className="bg-black-100 h-[36px] w-[1px] lg:h-[66px]"></li>
      <li className="flex items-center gap-2">
        <Image
          src="/images/scan-progressing.svg"
          alt="스캔중"
          width={imageSize}
          height={imageSize}
        />
        <div className="flex flex-col">
          <span className="caption2 lg:h3 text-text-normal">스캔중</span>
          <span className="h3 lg:title2 text-blue-primary">
            {statusCount.scan_in_progress}
          </span>
        </div>
      </li>
      <li className="bg-black-100 h-[36px] w-[1px] lg:h-[66px]"></li>
      <li className="flex items-center gap-2">
        <Image
          src="/images/scan-completed.svg"
          alt="스캔완료"
          width={imageSize}
          height={imageSize}
        />
        <div className="flex flex-col">
          <span className="caption2 lg:h3 text-text-normal">스캔완료</span>
          <span className="h3 lg:title2 text-success-dark">
            {statusCount.scan_completed}
          </span>
        </div>
      </li>
    </ul>
  )
}
