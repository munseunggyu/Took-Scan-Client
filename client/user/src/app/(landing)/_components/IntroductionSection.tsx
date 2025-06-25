// pages/index.tsx
import React from 'react'
import OverlapCards from './OverlapCards'
import topImg1 from '../_assets/image/intro1-1.svg'
import bottomImg1 from '../_assets/image/intro1-2.svg'
import topImg2 from '../_assets/image/intro2-1.svg'
import bottomImg2 from '../_assets/image/intro2-2.svg'

export default function Page() {
  return (
    <div className="px-6 py-14">
      <div className="mb-12 flex flex-col items-center justify-center gap-2">
        <div className="text-blue-primary btn1 flex w-full flex-col items-center justify-center">
          무거운 책과 등하교,
          <br /> 저도 불편해서요
        </div>
        <div className="title2 flex w-full flex-col items-center justify-center">
          대학생이 직접 만들었어요
        </div>
      </div>
      <div className="flex w-full flex-col gap-4">
        <OverlapCards
          top={{
            bubbleText: '들고 다니기 무겁고 불편한 책들!',
            bubbleBg: '#B5D5FF',
            cardBg: '#FFFFFF',
            imageSrc: topImg1,
            imageAlt: '책과 학생 일러스트',
          }}
          bottom={{
            bubbleText: 'PDF에 담아서 파일 하나로 가볍게👍',
            bubbleBg: '#FFFFFF',
            cardBg: '#B5D5FF',
            imageSrc: bottomImg1,
            imageAlt: 'PDF 변환 일러스트',
          }}
          overlapPx={16} // 16px만 겹치도록 조정
        />
        <OverlapCards
          top={{
            bubbleText: '찾기 어려운 오프라인 매장!',
            bubbleBg: '#B5D5FF',
            cardBg: '#FFFFFF',
            imageSrc: topImg2,
            imageAlt: '책과 학생 일러스트',
          }}
          bottom={{
            bubbleText: '비대면으로 편리하게 PDF 스캔💨',
            bubbleBg: '#FFFFFF',
            cardBg: '#B5D5FF',
            imageSrc: bottomImg2,
            imageAlt: 'PDF 변환 일러스트',
          }}
          overlapPx={16} // 16px만 겹치도록 조정
        />
      </div>
    </div>
  )
}
