'use client'

import { useState } from 'react'
import { Icon } from '@tookscan/components'
import Link from 'next/link'

const faqData = [
  {
    id: 1,
    question: 'OCR 기능이 뭔가요?',
    answer:
      'OCR(문자 인식) 기능을 사용하면 원하는 키워드나 페이지를 쉽게 검색하고, 내용을 바로 복사할 수 있어 학습 및 업무에 매우 효율적입니다.',
  },
  {
    id: 2,
    question: '견적은 어떻게 확인할 수 있나요?',
    answer:
      '주문서 작성 시 예상 금액을 실시간으로 확인할 수 있으며, 책이 툭스캔에 도착한 후 실제 페이지 수를 기준으로 확정 견적과 결제 링크를 카카오 알림톡으로 보내드립니다.',
  },
  {
    id: 3,
    question: '원본 책은 언제 받을 수 있나요?',
    answer:
      '스캔 작업이 완료되는 즉시 발송되며, 평균 2~3일 이내에 수령하실 수 있습니다. \n ※ 지역 및 배송사 상황에 따라 다소 차이가 있을 수 있습니다.',
  },
]

export default function QnASection() {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (id: number) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <section className="bg-black-800 w-full px-6 py-14 lg:rounded-b-xl lg:px-10">
      <div>
        {/* 제목 */}
        <div className="mb-8 text-start">
          <h2 className="text-[1.5rem] font-bold text-white">자주 묻는 질문</h2>
        </div>

        {/* FAQ 목록 */}
        <div className="flex w-full flex-col space-y-0">
          {faqData.map((item) => (
            <div key={item.id}>
              {/* 질문과 답변 */}
              <div className="border-b border-gray-600">
                <button
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between py-4 text-left"
                >
                  <span className="body1 text-white">{item.question}</span>
                  <Icon
                    id={openItems.includes(item.id) ? 'minus' : '+'}
                    className="h-5 w-5 flex-shrink-0 text-white"
                  />
                </button>

                {/* 답변 (아코디언) */}
                {openItems.includes(item.id) && (
                  <div className="pb-4">
                    <p className="body2 whitespace-pre-line leading-relaxed text-white">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 더 알아보기 링크 */}
        <div className="mt-8 flex w-full justify-end text-right">
          <Link
            href="/introduce/faq?tab=faq"
            className="btn2 flex items-center gap-1 text-white hover:text-gray-300"
          >
            더 알아보기
            <Icon id="chevron-right" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
