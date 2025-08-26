'use client'

import { Icon } from '@tookscan/components'
import clsx from 'clsx'
import Link from 'next/link'
import { InstargramIcon } from '@/assets/footerIcon/instargram'
import { BolgIcon } from '@/assets/footerIcon/blog'
import Image from 'next/image'

interface Props {
  isShow: boolean
}

export const Footer = ({ isShow }: Props) => {
  return (
    <footer
      className={clsx(
        'flex w-full bg-white px-6 py-8 lg:px-[2.5rem] lg:py-[32px]',
        isShow ? 'block' : 'hidden lg:block'
      )}
    >
      {/* 로고와 슬로건 */}
      <div className="flex flex-col items-start">
        {/* 로고 */}
        <div>
          <Icon
            id="blueLogo"
            className="text-blue-primary h-[33px] w-[80px] lg:h-[66px] lg:w-[160px]"
          />
        </div>

        {/* 슬로건 텍스트 */}
        <div className="mt-4 flex w-full justify-between text-black">
          <div>
            <p className="text-[12px] lg:text-[18px]">
              상쾌한 대학생활을 위한 스캔
            </p>
            <p className="text-[12px] lg:text-[18px]">한 방에 툭스캔</p>
          </div>
          <div className="flex flex-row gap-4">
            <div>
              <Link
                href="https://www.instagram.com/tookscan?igsh=Z3FtbXQxZWo2MXR6"
                className="block"
              >
                <InstargramIcon />
              </Link>
            </div>
            <div>
              <Link href="https://blog.naver.com/tookscan" className="block">
                <BolgIcon />
              </Link>
            </div>
          </div>
        </div>

        {/* 공백 */}
        <div className="h-[12px]" />

        {/* 주소 */}
        <p className="text-[10px] text-black lg:text-[14px]">
          인천시 서구 청라한울로 96, 321동 101호 툭스캔
        </p>

        {/* 공백 */}
        <div className="h-[12px]" />

        {/* 대표자 정보 */}
        <p className="text-[10px] text-black/55 lg:text-[14px]">
          대표자 민경훈 |{' '}
          <button
            onClick={() => navigator.clipboard.writeText('tookscan@gmail.com')}
            className="hover:text-blue-500 hover:underline"
            title="Copy"
          >
            tookscan@gmail.com
          </button>{' '}
          |{' '}
          <button
            onClick={() => navigator.clipboard.writeText('01076048320')}
            className="hover:text-blue-500 hover:underline"
            title="Copy"
          >
            010-2177-0130
          </button>
        </p>

        <p className="text-[10px] text-black/55 lg:text-[14px]">
          <Link href="/policy" className="hover:text-blue-500 hover:underline">
            이용 약관 | 개인정보 처리방침
          </Link>
        </p>

        <p className="text-[10px] text-black/55 lg:text-[14px]">
          <Link href="/" className="hover:text-blue-500 hover:underline">
            상호명 | 툭스캔 | 2025-인천서구-2996
          </Link>
        </p>

        {/* 공백 */}
        <div className="h-[12px]" />

        {/* 저작권 텍스트 */}
        <p className="text-[10px] text-black/55 lg:text-[14px]">
          © 툭스캔. All rights reserved | 207-08-81158
        </p>
      </div>
    </footer>
  )
}
