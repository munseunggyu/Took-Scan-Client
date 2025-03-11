'use client'

import bell from '@/assets/images/landing/bell.svg'
import { isPromotion } from '@/utils'
import Image from 'next/image'

export const PromotionBoard = () => {
  if (!isPromotion()) {
    return null
  }

  return (
    <div className="z-40 flex w-full flex-row items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-8 py-12 text-white body1">
      <Image src={bell} alt="bell" width={32} height={32} />
      <div>
        <div>(3/17~3/19) 한국공학대 제휴 오프라인 부스 이벤트</div>
        <div className="flex flex-row gap-2">
          *
          <span>
            전국을 대상으로 진행하는 비대면 서비스는 4월 초에 오픈할 예정이에요
          </span>
        </div>
      </div>
    </div>
  )
}
