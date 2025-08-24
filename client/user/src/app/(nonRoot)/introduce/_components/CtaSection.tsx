'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'

export const CtaSection = () => {
  const [pages, setPages] = useState('')

  const handlePageInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/,/g, '') // 쉼표 제거

    // 숫자만 허용
    if (!/^\d*$/.test(value)) {
      return
    }

    // 최대 4자리까지만 허용
    if (value.length > 4) {
      return
    }

    setPages(value)
  }

  const { offlinePrice, tookscanPrice, savings } = useMemo(() => {
    const pageCount = Number(pages)
    if (!pageCount || pageCount <= 0) {
      return {
        offlinePrice: null,
        tookscanPrice: null,
        savings: null,
      }
    }

    const offline = 25 * pageCount
    const tookscan = 10 * pageCount
    const savingAmount = offline - tookscan

    return {
      offlinePrice: offline,
      tookscanPrice: tookscan,
      savings: savingAmount,
    }
  }, [pages])

  const formatPrice = (price: number | null) => {
    if (price === null) {
      return <span className="font-bold">?</span>
    }
    return price.toLocaleString()
  }

  const formatPages = (pages: string) => {
    if (!pages) return ''
    return Number(pages).toLocaleString()
  }

  return (
    <section className="w-full bg-white lg:rounded-t-xl">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-start rounded-lg p-8 shadow-sm">
        <div className="mb-8 w-full text-start lg:justify-center">
          <h2 className="h2 text-text-normal lg:text-center lg:text-[2rem] lg:font-bold">
            예상금액 확인하기
          </h2>
          <p className="caption1 text-text-alternative mt-2 lg:text-center">
            책 한권을 PDF로 바꿀 때 얼마가 드는지 계산해드려요!
          </p>
        </div>

        <div className="l w-full rounded-2xl bg-[#F2F7FF80] p-8">
          <div className="flex items-center gap-4">
            <div className="relative flex justify-between">
              <input
                type="text"
                value={formatPages(pages)}
                onChange={handlePageInput}
                placeholder="0"
                className="w-full rounded-lg border border-gray-300 py-3 pl-4 pr-16 text-right focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                inputMode="numeric"
                pattern="[0-9]*"
              />
              <span className="text-text-alternative btn1 absolute right-4 top-1/2 -translate-y-1/2">
                페이지
              </span>
            </div>
            <p className="body2 text-text-normal text-nowrap">
              종이책을 PDF로 바꾸면
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="btn2 rounded-t-lg bg-gray-200 py-1 text-gray-700">
                오프라인
              </div>
              <div className="btn2 rounded-b-lg border border-gray-200 bg-white py-1 text-gray-800">
                {formatPrice(offlinePrice)} 원
              </div>
            </div>
            <div className="text-center">
              <div className="btn2 rounded-t-lg bg-blue-200 py-1 text-blue-700">
                툭스캔
              </div>
              <div className="btn2 rounded-b-lg border border-blue-200 bg-white py-1 text-blue-600">
                {formatPrice(tookscanPrice)} 원
              </div>
            </div>
          </div>

          <div className="mt-6 text-center text-gray-800">
            <p className="text-text-normal">
              <span className="body2">툭스캔 함께하면 </span>
              <span className="text-[0.875rem] font-bold">
                약{' '}
                <span className="text-red-500">
                  {savings ? savings.toLocaleString() : '?'}
                </span>{' '}
                원 더 아낄 수 있어요!
              </span>{' '}
            </p>
          </div>
        </div>

        <div className="text-black-600 caption1 mt-2">
          <p>*오프라인 평균 단가 : 1장당 25원 / 툭스캔 단가 : 1장당 10원</p>
        </div>

        <Link href="/apply" className="mt-8 w-full">
          <button className="btn1 bg-blue-primary w-full rounded-lg p-3 text-white transition-colors hover:bg-blue-600 lg:hidden">
            툭스캔에서 PDF 주문하기
          </button>
        </Link>
      </div>
    </section>
  )
}
