'use client'

import bell from '@/assets/images/landing/bell.svg'
import { isPromotion } from '@/utils'
import Image from 'next/image'

export const PromotionBoard = () => {
  if (!isPromotion()) {
    return null
  }

  return (
    <div className="z-40 flex w-full justify-center px-[1.5rem] py-[1rem] md:px-8 md:py-6">
      <div className="flex flex-col items-center rounded-2xl bg-black/60 px-[1.5rem] py-[1rem] md:px-8 md:py-6">
        <div className="flex items-center gap-2 rounded-full bg-zinc-900 px-[0.62rem] pb-[0.25rem] pt-[0.31rem] text-sm font-bold text-notification-light md:px-[1rem] md:pb-[0.44rem] md:pt-[0.5rem]">
          <Image src={bell} alt="bell" width={16} height={16} />
          <span>3/14~3/19</span>
          <Image src={bell} alt="bell" width={16} height={16} />
        </div>

        <div className="flex flex-col items-center pt-[0.75rem] text-white md:pt-4">
          <div className="whitespace-nowrap text-lg font-bold">
            한국공학대 제휴 오프라인 부스 이벤트
          </div>

          <div className="mt-1 block whitespace-nowrap text-center text-base font-normal md:hidden">
            신청서 작성하고, 오프라인 부스에 방문하여
            <br />
            다양한 혜택을 만나보세요.
          </div>
          <div className="mt-1 hidden text-center text-base font-normal md:block">
            신청서 작성하고, 오프라인 부스에 방문하여 다양한 혜택을 만나보세요.
          </div>

          <div className="mt-1 block text-center text-sm font-normal text-gray-300 md:hidden">
            * 전국 대상 비대면 스캔 서비스는
            <br />
            4월에 오픈 예정이에요.
          </div>
          <div className="mt-1 hidden text-center text-sm font-normal text-gray-300 md:block">
            * 전국 대상 비대면 스캔 서비스는 4월에 오픈 예정이에요.
          </div>
        </div>
      </div>
    </div>
  )
}
