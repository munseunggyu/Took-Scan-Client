// components/OverlapCards.tsx
import React from 'react'
import Image, { type StaticImageData } from 'next/image'

interface CardData {
  bubbleText: string
  bubbleBg: string
  cardBg: string
  imageSrc?: string | StaticImageData
  imageAlt?: string
}

interface OverlapCardsProps {
  top: CardData
  bottom: CardData
  /** 겹침 높이(px). 필요에 따라 조절 */
  overlapPx?: number
}

const OverlapCards = ({ top, bottom, overlapPx = 48 }: OverlapCardsProps) => {
  return (
    <div className="flex w-full flex-col justify-center">
      <div className="flex flex-col">
        {/* Top 카드 */}
        <div
          className="flex w-[90%] flex-col gap-3 rounded-2xl p-6"
          style={{
            backgroundColor: top.cardBg,
            boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
          }}
        >
          <div className="relative flex w-full justify-center">
            <div
              className="whitespace-nowrap rounded-full px-5 py-3 text-[1rem] font-semibold"
              style={{ backgroundColor: top.bubbleBg }}
            >
              {top.bubbleText}
            </div>
            {/* 꼬리 */}
            <div
              className="absolute left-1/2 top-full -translate-x-1/2"
              style={{
                width: 0,
                height: 0,
                borderLeft: '8px solid transparent',
                borderRight: '8px solid transparent',
                borderTop: `6px solid ${top.bubbleBg}`,
              }}
            />
          </div>
          {top.imageSrc && top.imageAlt && (
            <Image
              src={top.imageSrc}
              alt={top.imageAlt}
              className="h-auto w-full object-contain"
              priority
            />
          )}
        </div>
        {/* Bottom 카드 */}
        <div
          className="ml-auto flex w-[90%] flex-col gap-3 rounded-2xl p-6 shadow"
          style={{
            backgroundColor: bottom.cardBg,
            transform: `translateY(-${overlapPx}px)`,
            boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
          }}
        >
          <div className="relative flex w-full justify-center">
            <div
              className="whitespace-nowrap rounded-full px-5 py-3 text-[1rem] font-semibold"
              style={{ backgroundColor: bottom.bubbleBg }}
            >
              {bottom.bubbleText}
            </div>
            {/* 꼬리 */}
            <div
              className="absolute left-1/2 top-full -translate-x-1/2"
              style={{
                width: 0,
                height: 0,
                borderLeft: '8px solid transparent',
                borderRight: '8px solid transparent',
                borderTop: `6px solid ${bottom.bubbleBg}`,
              }}
            />
          </div>
          {bottom.imageSrc && bottom.imageAlt && (
            <Image
              src={bottom.imageSrc}
              alt={bottom.imageAlt}
              className="h-auto w-full object-contain"
              priority
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default OverlapCards
