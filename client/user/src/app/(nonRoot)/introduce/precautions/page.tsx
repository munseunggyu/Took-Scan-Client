'use client'

import { useState } from 'react'
import { useIsMobile } from '@tookscan/hooks'

import { CopyButton } from '@/components/common/CopyButton'
import delivery1 from './_assets/images/delivery1.svg'
import delivery2 from './_assets/images/delivery2.svg'
import delivery3 from './_assets/images/delivery3.svg'
import note1 from './_assets/images/note1.svg'
import note2 from './_assets/images/note2.svg'

import { Icon } from '@tookscan/components'
import { useSearchParams } from 'next/navigation'
import { InfoCard } from '../_components/InfoCard'

const PrecautionsPage = () => {
  // query로 받은 값이 있으면 그 값을 사용
  const searchParams = useSearchParams()
  const tab = searchParams.get('tab')
  const [activeTab, setActiveTab] = useState(tab || 'book')

  const { isLargeScreen } = useIsMobile()
  const isMobile = !isLargeScreen

  const address = ` \n 인천시 서구 청라한울로96, \n 321동 101호 툭스캔(본인이름)`
  const fullAddressToCopy = `받는이 : 툭스캔(본인이름)\n연락처 : 010-2177-0130\n주소 : (22747) ${address}`

  const bookPrecautions = {
    checkList: [
      '접혀있는 페이지는 펴주세요.',
      '스프링이 있는 책은 스프링을 제거해주세요.',
      '지우개가루, 먼지 등 이물질은 털어내주세요.',
      '포스트잇, 인덱스, 스티커가 붙어있으면 떼주세요.',
      '스테이플러가 찍혀있으면 박혀있는 심을 빼주세요.',
      '위 사항들을 지키지 않으면 기계가 고장나거나 페이지가 찢어질 수 있으니 꼭 지켜주세요.',
    ],
  }

  const deliveryPrecautions = {
    packaging: [
      '책을 비닐, 뽁뽁이 등으로 감싸서 박스에 담아주세요.',
      '박스에 남는 빈 공간은 신문지 등으로 가득 채워서 책이 흔들리지 않도록 고정시켜주세요.',
      '박스는 테이프로 꼼꼼하게 밀봉해주세요.',
    ],
    convenienceStore: [
      '편의점에 가서 직접 택배를 접수해요.',
      '무게가 500g 이하인 경우 방문 택배보다 저렴해요. ',
      'GS25 또는 CU 편의점에서 이용할 수 있어요.',
    ],
    visit: [
      '택배기사님이 직접 방문해서 택배를 수거해요.',
      '편의점 방문 택배보다 오히려 저렴해요.',
    ],
  }

  const renderContent = () => {
    if (activeTab === 'book') {
      return (
        <div className="space-y-4">
          <div className="text-start">
            <h2 className="h2 text-blue-primary">
              안전한 스캔을 위해 꼭 지켜주세요.
            </h2>
          </div>
          <InfoCard
            title="책 보내기 전 확인해주세요."
            imageUrl={note1}
            imageAlt="책 확인"
            listItems={bookPrecautions.checkList}
          />
          <div className="rounded-lg">
            <InfoCard
              title="이런 책은 어려워요."
              imageUrl={note2}
              imageAlt="스캔 어려운 책"
            >
              <ul className="text-normal body2 space-y-1">
                <li className="flex items-start">
                  <span className="bg-black-800 mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full" />
                  <span>
                    성경처럼 얇은 종이는 잘 찢어져서 스캔할 수 없어요.
                    <p className="text-blue-primary caption1">
                      * 해도 되는 책인지 고민이 되면{' '}
                      <a
                        href="https://pf.kakao.com/_uxixexln"
                        className="underline"
                      >
                        여기
                      </a>
                      로 문의주세요.
                    </p>
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="bg-black-800 mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full" />
                  <span>
                    얼룩이 있거나, 물에 젖는 등 변형된 페이지 찢어지는 등 손상된
                    페이지는 스캔할 수 없어요.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="bg-black-800 mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full" />
                  <span>
                    스프링 제거한 책의 경우, 스프링 구멍과 글자 사이 여백이
                    좁으면 글자가 잘릴 수 있어요.
                    <p className="caption1 text-blue-primary">
                      * 여백이 1.5cm이상 되어야하니 꼭 확인해주세요.
                    </p>
                  </span>
                </li>
              </ul>
            </InfoCard>
          </div>
        </div>
      )
    }
    if (activeTab === 'delivery') {
      return (
        <div className="space-y-8">
          <div>
            <div className="flex items-end justify-between">
              <div>
                <h3 className="h3 text-gray-800">주소 안내</h3>
                <p className="body2 mt-1 text-gray-500">
                  책이 준비되면 아래 주소로 보내주세요.
                </p>
              </div>
              <CopyButton
                textToCopy={fullAddressToCopy}
                toastMessage="툭스캔 주소를 복사했어요"
                className="btn2 text-text-alternative underline hover:text-blue-600"
              />
            </div>
            <div className="body2 mt-4 space-y-2 rounded-lg bg-white">
              <div className="bg-black-50 flex items-start rounded-lg p-3">
                <span className="text-text-alternative w-[86px] flex-shrink-0">
                  받는이
                </span>
                <span className="text-text-normal">툭스캔(본인이름)</span>
              </div>
              <div className="bg-black-50 flex items-start rounded-lg p-3">
                <span className="text-text-alternative w-[86px] flex-shrink-0">
                  연락처
                </span>
                <span className="text-text-normal">본인 연락처 작성</span>
              </div>
              <div className="bg-black-50 flex items-start rounded-lg p-3">
                <span className="text-text-alternative w-[86px] flex-shrink-0">
                  책 보낼 주소
                </span>
                <span className="text-text-normal whitespace-pre-line">
                  (22747)
                  {address}
                </span>
              </div>
            </div>
          </div>
          <InfoCard
            title="택배 포장 방법"
            imageUrl={delivery1}
            imageAlt="택배 포장 아이콘"
            listItems={deliveryPrecautions.packaging}
          />
          <div className="space-y-1">
            <div className="caption2 bg-success-dark w-fit rounded-md p-2 text-white">
              툭스캔 이용 TIP
            </div>
            <div className="rounded-lg bg-[#00A8561A] p-4 text-sm">
              <p className="btn2 text-success-dark">
                교보문고, YES24, 알라딘 등 <br />
                온라인 서점에서 책을 구매할 경우
                <br />
                배송지를 툭스캔으로 하면 빠르게 받아보실 수 있어요.
              </p>
              <div className="text-success-dark caption2 mt-1 flex flex-row items-center gap-1">
                <Icon id="infoCircle" className="h-4 w-4 opacity-60" />{' '}
                <div>
                  툭스캔 주문 정보와 책 구매자 정보를 동일하게 맞춰주세요.
                  <br />
                  보내주신 책과 주문이 확인되면 PDF 스캔 후 책을
                  돌려보내드립니다.
                </div>
              </div>
            </div>
            <p className="caption1 text-text-alternative">
              *주문자가 확인이 되지 않을 경우, 해당 책은 7일 뒤 폐기됩니다.
            </p>
          </div>
          <InfoCard
            title="방문 택배 이용 방법"
            imageUrl={delivery3}
            imageAlt="방문 택배 아이콘"
            listItems={deliveryPrecautions.visit}
          >
            <ul className="body2 space-y-1.5">
              {deliveryPrecautions.visit.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="bg-black-800 mr-2 mt-1.5 h-1.5 w-1.5 rounded-full" />
                  <span className="text-normal body2">{item}</span>
                </li>
              ))}
              <li className="flex items-start">
                <span className="bg-black-800 mr-2 mt-1.5 h-1.5 w-1.5 rounded-full" />
                <span className="text-normal body2">
                  방문 택배는{' '}
                  <a
                    href={
                      isMobile
                        ? 'https://www.cupost.co.kr/postbox/main.cupost'
                        : 'https://www.cupost.co.kr/postbox/home/general/selectReservation.cupost'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    여기
                  </a>
                  서 할인된 가격으로 예약해요.
                </span>
              </li>
            </ul>
          </InfoCard>

          <InfoCard
            title="편의점 택배 이용 방법"
            imageUrl={delivery2}
            imageAlt="편의점 택배 아이콘"
            listItems={deliveryPrecautions.convenienceStore}
          />

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="flex flex-col items-center gap-1 rounded-md bg-blue-50 p-4">
              <span className="bg-blue-primary caption2 rounded-md px-2 py-1 text-white">
                GS25편의점
              </span>
              <p className="text-text-normal h3">반값택배</p>
              <p className="h2 text-text-normal">GS25 청라드림점</p>
              <a
                href="https://m.blog.naver.com/PostView.naver?blogId=tookscan&logNo=223873524949&navType=by"
                target="_blank"
                rel="noopener noreferrer"
                className="btn2 text-text-alternative inline-flex items-center justify-center hover:text-blue-600"
              >
                사용방법 알아보기
                <Icon id="search" className="ml-1 h-3 w-3" />
              </a>
            </div>
            <div className="flex flex-col items-center gap-1 rounded-md bg-blue-50 p-4">
              <span className="bg-blue-primary caption2 rounded-md px-2 py-1 text-white">
                CU편의점
              </span>
              <p className="text-text-normal h3">알뜰택배</p>
              <p className="h2 text-text-normal">CU 청라풍경채점</p>
              <a
                href="https://m.blog.naver.com/PostView.naver?blogId=tookscan&logNo=223873524949&navType=by"
                target="_blank"
                rel="noopener noreferrer"
                className="btn2 inline-flex items-center justify-center text-gray-500 hover:text-blue-600"
              >
                사용방법 알아보기
                <Icon id="search" className="ml-1 h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      )
    }
  }

  return (
    <div className="w-full px-6 py-8">
      <div className="mb-4 flex justify-start">
        <div className="flex justify-start gap-3">
          <button
            onClick={() => setActiveTab('book')}
            className={`btn2 rounded-full px-4 py-2 transition-all duration-300 ${
              activeTab === 'book'
                ? 'border-blue-primary bg-blue-primary text-white'
                : 'border-blue-primary text-blue-primary border bg-white'
            }`}
          >
            책 유의사항
          </button>
          <button
            onClick={() => setActiveTab('delivery')}
            className={`btn2 rounded-full px-4 py-2 transition-all duration-300 ${
              activeTab === 'delivery'
                ? 'border-blue-primary bg-blue-primary text-white'
                : 'border-blue-primary text-blue-primary border bg-white'
            }`}
          >
            택배 유의사항
          </button>
        </div>
      </div>
      <div className="">{renderContent()}</div>
    </div>
  )
}

export default PrecautionsPage
