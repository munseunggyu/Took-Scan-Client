'use server'
import Steps from '@/app/(landing)/_components/Steps'
import { Button } from '@tookscan/components'
import Image from 'next/image'
import Link from 'next/link'
import Took from './_assets/image/home/eyes.svg'
import Background from './_assets/image/mainbg.svg'

const Landing = async () => {
  return (
    <div>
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
            <div className="juistify-center flex max-w-96 flex-col items-center gap-[3.12rem]">
              {/* 로고 */}
              <Image
                src={Took}
                alt="툭스캔"
                width={240}
                height={150}
                className="transform"
              />
              <div className="z-10 flex w-full flex-col items-center justify-center">
                <div className="font-bold text-white title1">
                  가벼운 대학생활
                </div>
                <div className="font-bold text-white title1">
                  툭스캔으로 시작하자!
                </div>
              </div>
              <Link
                href="/apply"
                className="relative z-50 flex w-full max-w-96 flex-1 text-[1.125rem] font-bold"
              >
                <Button variant="primary" size="lg" className="w-full">
                  신청하러 가기
                </Button>
              </Link>
            </div>
          </div>
        </div>
        <Steps />
      </div>
    </div>
  )
}

export default Landing
