'use client'

import { Button, Icon } from '@tookscan/components'
import Link from 'next/link'

const SuccessPage = () => {
  return (
    <div className="bg-blue-secondary flex w-full flex-col items-center justify-center px-4 py-12 text-center lg:py-36">
      {/* 원 3개 */}
      <div className="mb-6 flex items-center justify-center space-x-3">
        <div className="h-4 w-4 rounded-full bg-gray-300" />
        <div className="bg-blue-primary h-4 w-4 rounded-full" />
        <div className="h-4 w-4 rounded-full bg-gray-300" />
      </div>

      {/* 로고 */}
      <div className="mb-6">
        <Icon
          id="blueLogo"
          className="text-blue-primary h-[66px] w-40 lg:h-[99px] lg:w-60"
        />
      </div>

      {/* 타이틀 */}
      <h1 className="text-blue-primary mb-2 text-[24px] font-bold">
        가입성공!
      </h1>
      <p className="text-black-700 text-[16px]">
        툭스캔과 함께 가볍게 스캔해 보세요!
      </p>

      {/* 버튼 */}
      <div className="mt-8 flex w-full flex-col items-center space-y-4">
        {/* 로그인 버튼 */}
        <Link href="/auth/login" className="w-full max-w-96">
          <Button className="w-full" variant="primary" size="md">
            로그인
          </Button>
        </Link>

        {/* 홈으로 버튼 */}
        <Link href="/" className="w-full max-w-96">
          <Button className="w-full" variant="secondary" size="md">
            홈으로
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default SuccessPage
