'use client'

import { isPromotionDeploy } from '@/utils'
import { Button } from '@tookscan/components'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import BookBg from '../../_assets/image/home/bookBg.svg'
import mbBookBg from '../../_assets/image/home/mbBookBg.svg'

export const Service = () => {
  const router = useRouter()

  return (
    <section
      id="section2"
      className="relative flex w-full items-center justify-center px-[1rem] pt-[4rem] md:py-[6.25rem]"
    >
      {/* 모바일 전용 배경 이미지 */}
      {/* <div className="absolute left-20 top-0 z-0 h-full w-full md:hidden">
        <Image
          src={BookBg}
          alt="툭스캔 배경"
          fill
          className="object-cover opacity-10"
        />
      </div> */}
      <div className="z-10 flex w-full max-w-[72rem] flex-col justify-between gap-[2rem] overflow-hidden lg:flex-row">
        <div className="flex w-full flex-col">
          <div className="flex flex-col justify-center">
            <div className="mb-[0.25rem] text-[1.255rem] text-blue-primary">
              서비스 소개
            </div>
            <div className="mb-[1rem] title1">
              무거운 고민, <br /> 가볍게 해결해요!
            </div>
            <div className="mb-[1rem] text-gray-500 body1 lg:mb-[5rem]">
              당신을 위한 비대면 셀프스캔 서비스,
              <br />
              무거운 전공책·서적을 PDF로 스캔해보세요!
            </div>
            <div className="mb-[1rem] hidden w-fit rounded-md bg-black px-[1rem] py-[0.5rem] text-[1.125rem] text-white lg:flex">
              🏅 업계 최고에요 🏅
            </div>
            {/* 박스 3개 배치 */}
            <div className="lg:m-w-[30rem] flex w-full flex-col gap-4 whitespace-nowrap">
              <div className="flex w-full items-center justify-start gap-1 rounded-lg bg-blue-secondary p-3 lg:p-6">
                <p className="relative w-fit text-blue-primary btn1 after:absolute after:bottom-[-2px] after:left-0 after:h-[4px] after:w-full after:bg-yellow-300">
                  # 최대 600 dpi
                </p>
                <p className="text-black btn1">초고해상도 품질</p>
              </div>

              <div className="flex items-center justify-start gap-1 rounded-lg bg-blue-secondary p-3 lg:p-6">
                <p className="relative text-blue-primary btn1 after:absolute after:bottom-[-2px] after:left-0 after:h-[4px] after:w-full after:bg-yellow-300">
                  OCR 옵션
                </p>
                <p className="text-black btn1">무료 제공! (ctrl+F 검색 가능)</p>
              </div>

              <div className="flex items-center justify-start gap-1 rounded-lg bg-blue-secondary p-3 lg:p-6">
                <p className="relative w-fit text-blue-primary btn1 after:absolute after:bottom-[-2px] after:left-0 after:h-[4px] after:w-full after:bg-yellow-300">
                  # 선명한 품질 + 문자 인식
                </p>
                <p className="text-black btn1">까지, 툭스캔에서 한 번에!</p>
              </div>
              <Button
                className="z-10 mt-[2rem] hidden w-full max-w-[30rem] font-bold btn1 lg:flex"
                variant="primary"
                size="md"
                onClick={() => router.push('/apply')}
                disabled={isPromotionDeploy()}
              >
                스캔하러 가기
              </Button>
            </div>
          </div>
        </div>

        <Image
          src={BookBg}
          alt="툭스캔"
          className="hidden w-full lg:flex lg:max-w-[42rem]"
        />
        <div className="flex w-full flex-row justify-end">
          <Image src={mbBookBg} alt="툭스캔" className="lg:hidden" />
        </div>
      </div>
    </section>
  )
}
