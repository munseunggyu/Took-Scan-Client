'use server'
import { PromotionBoard } from '@/app/(landing)/_components'
import Steps from '@/app/(landing)/_components/Steps'
import { isPromotionDeploy } from '@/utils'
import { Button, Icon } from '@tookscan/components'
import Image from 'next/image'
import Link from 'next/link'
import Took from './_assets/image/home/eyes.svg'
import Background from './_assets/image/mainbg.svg'

const Landing = async () => {
  return (
    <div>
      {/* 모바일 스캔하기 버튼 */}
      {!isPromotionDeploy ? (
        <Link
          href="/apply"
          className="group fixed bottom-8 right-8 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-blue-primary text-sm font-bold text-white transition-transform duration-500 ease-in-out lg:hidden"
          style={{ boxShadow: '0 10px 30px rgba(0, 0, 0, 0.7)' }}
        >
          <div className="relative h-full w-full">
            <Icon
              id="barcode-read"
              className="absolute inset-0 m-auto transition-opacity duration-500 ease-in-out hover:rotate-12 group-hover:opacity-0"
              width={24}
              height={24}
            />
            <span className="absolute inset-0 m-auto flex rotate-12 transform items-center justify-center text-xs opacity-0 transition-all duration-500 ease-in-out group-hover:rotate-0 group-hover:scale-110 group-hover:opacity-100">
              스캔하기
            </span>
          </div>
        </Link>
      ) : (
        <button
          className="group fixed bottom-8 right-8 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-black-200 text-sm font-bold text-white transition-transform duration-500 ease-in-out lg:hidden"
          style={{ boxShadow: '0 10px 30px rgba(0, 0, 0, 0.7)' }}
          disabled
        >
          <div className="relative h-full w-full">
            <Icon
              id="barcode-read"
              className="absolute inset-0 m-auto transition-opacity duration-500 ease-in-out hover:rotate-12 group-hover:opacity-0"
              width={24}
              height={24}
            />
            <span className="absolute inset-0 m-auto flex rotate-12 transform items-center justify-center text-xs opacity-0 transition-all duration-500 ease-in-out group-hover:rotate-0 group-hover:scale-110 group-hover:opacity-100">
              스캔하기
            </span>
          </div>
        </button>
      )}

      <div className="flex flex-col">
        <div className="relative h-screen w-full">
          {/* 배경 이미지 */}
          <Image
            src={Background}
            alt="배경"
            layout="fill" // 이미지가 부모 div를 가득 채움
            objectFit="cover" // 화면 크기에 맞게 조정
            objectPosition="center" // 중앙 정렬
            priority // 성능 최적화를 위해 우선 로드
          />
          <div className="flex h-full w-full items-center justify-center">
            <div className="juistify-center flex w-full max-w-3xl flex-col items-center gap-[3.12rem] px-4">
              <PromotionBoard />
              {/* 로고 */}
              <Image
                src={Took}
                alt="툭스캔"
                width={240}
                height={150}
                className="h-[100px] w-[160px] transform lg:h-[150px] lg:w-[240px]"
              />
              <div className="z-10 flex w-full flex-col items-center justify-center">
                <div className="font-bold text-white title1">
                  가벼운 대학생활
                </div>
                <div className="font-bold text-white title1">
                  툭스캔으로 시작하자!
                </div>
              </div>

              {!isPromotionDeploy() ? (
                <Link
                  href="/apply"
                  className="relative z-40 flex w-full flex-1 text-[1.125rem] font-bold"
                >
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full max-w-96"
                  >
                    신청하러 가기
                  </Button>
                </Link>
              ) : (
                <div className="relative z-40 flex w-full flex-1 text-[1.125rem] font-bold">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full max-w-96"
                    disabled
                  >
                    신청하러 가기
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
        <Steps />
      </div>
    </div>
  )
}

export default Landing
