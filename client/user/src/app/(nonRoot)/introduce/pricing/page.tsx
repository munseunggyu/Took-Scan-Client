'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { PricingIcon } from '../_assets/PricingIcon'
import { PricingMobile } from '../_assets/PricingMobile'
import { Icon } from '@tookscan/components'

export default function PricingPage() {
  const springRef = useRef<HTMLDivElement | null>(null) // 스프링 제본 표 전체 컨테이너
  const cardRef = useRef<HTMLDivElement | null>(null) // "스프링 제본" 클릭 트리거 영역(위쪽)
  const shippingRef = useRef<HTMLDivElement | null>(null) // 반환 택배비 표 전체 컨테이너
  const shippingCardRef = useRef<HTMLDivElement | null>(null) // "반환 택배비" 클릭 트리거 영역(위쪽)
  const [highlight, setHighlight] = useState(false)
  const [shippingHighlight, setShippingHighlight] = useState(false)
  const pathname = usePathname()

  const handleScrollToSpring = () => {
    springRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setHighlight(true)
    setShippingHighlight(false)
  }

  const handleScrollToShipping = () => {
    shippingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setShippingHighlight(true)
    setHighlight(false)
  }

  // 바깥 클릭으로 하이라이트 해제
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const springTableBox = springRef.current
      const springTriggerBox = cardRef.current
      const shippingTableBox = shippingRef.current
      const shippingTriggerBox = shippingCardRef.current
      const target = e.target as Node

      // 스프링 제본 하이라이트 해제
      if (
        highlight &&
        springTableBox &&
        !springTableBox.contains(target) &&
        springTriggerBox &&
        !springTriggerBox.contains(target)
      ) {
        setHighlight(false)
      }

      // 반환 택배비 하이라이트 해제
      if (
        shippingHighlight &&
        shippingTableBox &&
        !shippingTableBox.contains(target) &&
        shippingTriggerBox &&
        !shippingTriggerBox.contains(target)
      ) {
        setShippingHighlight(false)
      }
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [highlight, shippingHighlight])

  // 라우트 변경 시 해제 (다른 곳으로 이동하면 꺼짐)
  useEffect(() => {
    setHighlight(false)
    setShippingHighlight(false)
  }, [pathname])

  // ESC 키로 하이라이트 해제
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setHighlight(false)
        setShippingHighlight(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="w-full bg-white px-6 py-8 lg:px-10">
      {/* 메인 헤드라인 */}
      <div className="text-center">
        <h1 className="h2 lg:h1 mb-4 text-start font-bold text-black">
          스캔 품질은 최고, <br /> 가격은 "진짜" 최저가
        </h1>

        {/* 영수증 스타일 컨테이너 */}
        <div className="mx-auto mb-8">
          <div className="overflow-hidden rounded-2xl border-[1px] border-gray-200 bg-white">
            {/* 이미지 섹션 - 둥근 상단 테두리 */}
            <div className="bg-gradient-to-b">
              <div className="flex w-full justify-center bg-[#DBE9FF]">
                <PricingIcon className="hidden lg:block" />
                <PricingMobile className="block lg:hidden" />
              </div>
            </div>
            <div className="px-4 py-6">
              <h2 className="h3 mb-2 text-start font-bold text-gray-900">
                스캔 비용
              </h2>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-black-500 body1">스캔 (1P)</span>
                  <span className="body1 text-black-700">10원</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-black-500 body1">재단 (권당)</span>
                  <span className="body1 text-black-700">1,000원</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-black-500 body1 flex flex-row items-center gap-1">
                    OCR (1P)
                    <div className="btn2 rounded-md bg-[#84B1FF] px-2 text-white">
                      옵션
                    </div>
                  </div>
                  <span className="body1 text-black-700">5원</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-black-500 body1 flex flex-row items-center gap-1">
                    원데이 스캔 (1P)
                    <div className="btn2 rounded-md bg-[#84B1FF] px-2 text-white">
                      옵션
                    </div>
                  </div>
                  <span className="body1 text-black-700">5원</span>
                </div>
              </div>
              <div className="my-5 border-t-2 border-dashed border-gray-200"></div>
              <div>
                <h2 className="h3 mb-2 text-start font-bold text-gray-900">
                  복원 비용
                </h2>
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-black-500 body1">낱장 반환</span>
                    <span className="text-black-700 body1">0원</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div
                      ref={cardRef}
                      className="text-black-500 body1 cursorPointer flex select-none items-center gap-1"
                      onClick={handleScrollToSpring}
                      title="스프링 제본 비용 안내로 이동"
                    >
                      스프링 제본{' '}
                      <Icon
                        id="infoCircle"
                        width={16}
                        height={16}
                        className="text-black-500 opacity-50"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="body1 text-black-700">3,000원~</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div
                      ref={shippingCardRef}
                      className="text-black-500 body1 cursorPointer flex select-none items-center gap-1"
                      onClick={handleScrollToShipping}
                      title="반환 택배비 안내로 이동"
                    >
                      반환 택배비{' '}
                      <Icon
                        id="infoCircle"
                        width={16}
                        height={16}
                        className="text-black-500 opacity-50"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="body1 text-black-700">3,000원~</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="my-5 border-t-2 border-dashed border-gray-200"></div>
              <Link href="/apply" className="inline-block w-full">
                <button className="btn1 bg-blue-primary w-full rounded-lg px-8 py-4 text-white">
                  견적 확인하기
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 가격 정보 섹션 */}
      <div>
        <div className="mx-auto max-w-4xl space-y-8">
          {/* 최저가 보장 - 메인 헤드라인 강조 */}
          <div className="text-start">
            <div className="h2 lg:h1 mb-2 font-bold text-black">
              마진없는 <br />
              최저가로 맞췄어요
            </div>
            <p className="body2 text-text-alternative">
              택배비 부담을 줄여드리기 위해 <br /> 택배사와 제휴해서 마진없는
              최저가로 맞췄어요.
            </p>
          </div>

          {/* 스프링 제본 비용 안내 */}
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Icon
                id="infoCircle"
                width={16}
                height={16}
                className="text-[#5592FC] opacity-50"
              />

              <h3 className="btn2 text-[#5592FC]">스프링 제본 비용 안내</h3>
            </div>
            <div
              ref={springRef}
              className={`relative overflow-hidden rounded-lg border border-gray-200 bg-white transition-all duration-300 ${highlight ? 'border-none shadow-[0_0_0_2px_#5592FC,0_0_0_8px_#DBE9FF]' : ''} `}
            >
              <table className="w-full">
                <thead>
                  <tr style={{ backgroundColor: '#B5D5FF' }}>
                    <th className="btn2 px-6 py-3 text-center text-[#1F45AA]">
                      페이지 수
                    </th>
                    <th className="btn2 px-6 py-3 text-center text-[#1F45AA]">
                      분철 권수
                    </th>
                    <th className="btn2 px-6 py-3 text-center text-[#1F45AA]">
                      스프링 제본 금액
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="text-text-normal caption1 px-6 py-3 text-center">
                      ~400p
                    </td>
                    <td className="text-text-normal caption1 px-6 py-3 text-center">
                      1권
                    </td>
                    <td className="text-text-normal caption1 px-6 py-3 text-center">
                      3,000원
                    </td>
                  </tr>
                  <tr>
                    <td className="text-text-normal caption1 px-6 py-3 text-center">
                      401~700p
                    </td>
                    <td className="text-text-normal caption1 px-6 py-3 text-center">
                      2권
                    </td>
                    <td className="text-text-normal caption1 px-6 py-3 text-center">
                      6,000원
                    </td>
                  </tr>
                  <tr>
                    <td className="text-text-normal caption1 px-6 py-3 text-center">
                      701~1,000p
                    </td>
                    <td className="text-text-normal caption1 px-6 py-3 text-center">
                      3권
                    </td>
                    <td className="text-text-normal caption1 px-6 py-3 text-center">
                      9,000원
                    </td>
                  </tr>
                  <tr>
                    <td className="text-text-normal caption1 px-6 py-3 text-center">
                      1,001~1,300p
                    </td>
                    <td className="text-text-normal caption1 px-6 py-3 text-center">
                      4권
                    </td>
                    <td className="text-text-normal caption1 px-6 py-3 text-center">
                      12,000원
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 반환 택배비 안내 */}
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Icon
                id="infoCircle"
                width={16}
                height={16}
                className="text-[#5592FC] opacity-50"
              />

              <h3 className="btn2 text-[#5592FC]">반환 택배비 안내</h3>
            </div>
            <div
              ref={shippingRef}
              className={`relative overflow-hidden rounded-lg border border-gray-200 bg-white transition-all duration-300 ${shippingHighlight ? 'border-none shadow-[0_0_0_2px_#5592FC,0_0_0_8px_#DBE9FF]' : ''} `}
            >
              <table className="w-full">
                <thead>
                  <tr style={{ backgroundColor: '#B5D5FF' }}>
                    <th className="btn2 px-6 py-3 text-center text-[#1F45AA]">
                      무게
                    </th>
                    <th className="btn2 px-6 py-3 text-center text-[#1F45AA]">
                      가격
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="text-text-normal caption1 px-6 py-3 text-center">
                      0~5kg
                    </td>
                    <td className="text-text-normal caption1 px-6 py-3 text-center">
                      3,000원
                    </td>
                  </tr>
                  <tr>
                    <td className="text-text-normal caption1 px-6 py-3 text-center">
                      5~10kg
                    </td>
                    <td className="text-text-normal caption1 px-6 py-3 text-center">
                      4,000원
                    </td>
                  </tr>
                  <tr>
                    <td className="text-text-normal caption1 px-6 py-3 text-center">
                      10~15kg
                    </td>
                    <td className="text-text-normal caption1 px-6 py-3 text-center">
                      5,000원
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-2 text-start">
              <p className="caption1 text-text-alternative">
                *제주도/도서산간 지역은 추가 운임비가 책정돼요.
              </p>
            </div>
          </div>

          {/* 주의사항 */}
        </div>
      </div>
    </div>
  )
}
