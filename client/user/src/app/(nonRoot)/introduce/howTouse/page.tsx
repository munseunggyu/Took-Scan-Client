'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { InfoCard } from '../_components/InfoCard'

import use1 from './_assets/use1.svg'
import use2 from './_assets/use2.svg'
import use3_5_hover from './_assets/use3.5-2.svg'
import use3_5 from './_assets/use3.5.svg'
import use3 from './_assets/use3.svg'
import use4 from './_assets/use4.svg'

const HowToUsePage = () => {
  const [isHovering, setIsHovering] = useState(false)

  return (
    <div>
      <div className="w-full bg-white px-6 pb-[2.5rem] pt-4 lg:rounded-b-xl lg:px-[2.5rem]">
        {/* <div className="text-start">
        <h1 className="h1 text-gray-800">툭스캔 이용방법</h1>
      </div> */}

        <div className="flex flex-col items-center gap-5">
          {/* Step 1 */}
          <InfoCard
            step={1}
            title="신청서를 작성해요"
            imageUrl={use1}
            imageAlt="신청서 작성"
            imageHeight="h-[11.25rem]"
          >
            <div className="body2 space-y-4">
              <p>
                PDF로 변환할 책 이름, 페이지 수,{' '}
                <span className="font-semibold">*복원옵션</span>을 선택하고
                주문을 접수해주세요.
              </p>
              <div className="caption1">
                <div>*복원옵션이란?</div>
                <p className="text-text-normal mt-1">
                  PDF 스캔한 책을 어떻게 처리할지 선택할 수 있어요. <br />
                  낱장으로 두거나, 스프링으로 제본할 수 있어요.
                </p>
              </div>
            </div>
          </InfoCard>

          {/* Step 2 */}
          <InfoCard
            step={2}
            title={
              <>
                툭스캔 사무실로
                <br />
                PDF로 변환할 책을 보내주세요.
              </>
            }
            imageUrl={use2}
            imageAlt="책 보내기"
            imageHeight="h-[11.25rem]"
          >
            <div className="body2 flex flex-col">
              <p>
                보내주신 책에 이상이 없는지 툭스캔에서 꼼꼼히 확인하고
                알려드려요.
              </p>
              <Link href="/introduce/precautions">
                <button className="btn2 text-blue-primary border-blue-primary my-2 w-fit rounded-md border p-2 text-center transition-colors hover:bg-gray-50">
                  유의사항 확인하기 &gt;
                </button>
              </Link>
              <p className="caption1 text-text-alternative">
                *책에 문제가 있으면 스캔이 불가능하니, 꼭 확인해주세요.
              </p>
            </div>
          </InfoCard>

          {/* Step 3 */}
          <InfoCard
            step={3}
            title={
              <>
                최종금액을 확인하고 결제해요.
                <br />
                그럼 PDF 스캔이 시작돼요!
              </>
            }
            imageUrl={use3}
            imageAlt="결제하기"
            imageHeight="h-[11.25rem]"
          >
            <div className="body2">
              <p>
                최종 견적는 카카오 알림톡으로 받아볼 수 있어요. 금액을 확인하고,
                원하는 결제수단으로 결제해요.
              </p>
              <p className="caption1 text-text-alternative mt-2">
                *견적금액은 내 주문 목록에서 확인할 수 있어요.
              </p>
              <Link href="/profile/order">
                <span className="text-blue-primary btn2">
                  주문목록 바로가기 &gt;
                </span>
              </Link>
            </div>
          </InfoCard>

          {/* Intermediate Step */}
          <div
            className="w-full cursor-pointer"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <Image
              src={isHovering ? use3_5_hover : use3_5}
              alt="검수 및 스캔"
              className="w-full"
              priority
            />
          </div>

          {/* Step 4 */}
          <InfoCard
            step={4}
            title={
              <>
                스캔이 완료되었어요!
                <br />
                완성된 PDF를 메일로 받아요.
              </>
            }
            imageUrl={use4}
            imageAlt="PDF 받기"
            imageHeight="h-[11.25rem]"
          >
            <div className="body2">
              <p>
                스캔이 끝나면 입력하신 이메일로 PDF 파일을 보내드려요. (복원
                옵션을 선택하셨다면 복원된 책은 배송지로 안전하게 보내드려요.)
              </p>
              <p className="caption1 text-text-alternative mt-2">
                *배송현황은 내 주문 목록에서 확인할 수 있어요.
              </p>
              <Link href="/profile/order">
                <span className="text-blue-primary btn2">
                  주문목록 바로가기 &gt;
                </span>
              </Link>
            </div>
          </InfoCard>
        </div>
        <p className="caption1 text-text-alternative mt-3">
          *툭스캔의 서비스는
          <Link
            href="https://blog.naver.com/tookscan/223874701453"
            className="border-text-alternative text-text-alternative border-b"
          >
            "빠른발 서비스"
          </Link>
          와 함께 해요
        </p>

        <div className="mt-6 border-t border-gray-200 lg:hidden">
          <div className="mt-3 flex justify-end">
            <Link href="/introduce/faq">
              <span className="text-text-alternative btn2 mt-3 lg:hidden">
                더 궁금한 점이 있나요?
              </span>
            </Link>
          </div>
        </div>
        <Link href="/apply" className="mt-8 block">
          <button className="bg-blue-primary btn1 w-full rounded-lg p-3 text-white transition-colors hover:bg-blue-600 lg:hidden">
            PDF 주문하기
          </button>
        </Link>
      </div>
      <div className="mt-[2rem] flex w-full justify-end">
        <Link href="/introduce/faq">
          <span className="text-text-alternative btn2 border-text-alternative mt-3 w-full justify-end border-b">
            더 궁금한 점이 있나요?
          </span>
        </Link>
      </div>
    </div>
  )
}

export default HowToUsePage
