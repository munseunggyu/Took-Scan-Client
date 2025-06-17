'use client'

import { Button } from '@tookscan/components'

export default function OrderEditBlockedModal() {
  return (
    <div>
      <div className="p-8">
        <p className="h1 mb-4 text-black">주문 수정 불가</p>
        <p className="text-text-normal body2 mb-2">
          주문서를 수정할 수 없어요. 보내주신 책이 툭스캔 사무실에 도착해서,
          작업을 진행하고 있으니 조금만 기다려주세요.
        </p>
        <a
          href="https://pf.kakao.com/_uxixexln/chat"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2"
        >
          <span className="text-text-alternative btn2">고객센터 문의하기</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="5"
            height="8"
            fill="none"
            viewBox="0 0 5 8"
          >
            <path
              stroke="#838A94"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.333"
              d="m1.281 1 3 3-3 3"
            ></path>
          </svg>
        </a>
      </div>
      <Button
        type="button"
        variant="primary"
        className="h-[70px] w-full rounded-none"
      >
        <span className="h2">확인</span>
      </Button>
    </div>
  )
}
