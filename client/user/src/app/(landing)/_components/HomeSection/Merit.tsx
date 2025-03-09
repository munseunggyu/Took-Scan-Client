import { Icon } from '@tookscan/components'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import Document from '../../_assets/image/home/documents.svg'
import DocumentMobile from '../../_assets/image/home/documentsMobile.svg'
import MinPrice from '../../_assets/image/home/minPrice.svg'
import MinPriceMobile from '../../_assets/image/home/minPriceMobile.svg'
import Speed from '../../_assets/image/home/speed.svg'
import SpeedMobile from '../../_assets/image/home/speedMobile.svg'

const features = [
  {
    id: 0,
    title: '합법적인 스캔',
    desc: '법률 자료부터 특허 출원까지! \n 툭스캔에서 2년간 꼼꼼히 준비했어요',
    image: Document,
    mobileImage: DocumentMobile,
  },
  {
    id: 1,
    title: '업계 최저가 도전',
    desc: '1페이지에 단, 10원! 믿겨지시나요? \n 업계 최저가로 툭스캔을 만나보세요',
    image: MinPrice,
    mobileImage: MinPriceMobile,
  },
  {
    id: 2,
    title: '빠른신청 & 간편한 결제',
    desc: '시간을 아끼고, 더 큰 가치를 만드세요! \n소중한 시간을 절약하세요',
    image: Speed,
    mobileImage: SpeedMobile,
  },
]

const Merit = () => {
  const sliderRef = useRef<HTMLDivElement | null>(null)
  const [isPaused, setIsPaused] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)

  useEffect(() => {
    const slider = sliderRef.current
    if (!slider) return

    let animationFrame: number

    const scroll = () => {
      if (!slider || isPaused) return

      // 스크롤 진행
      slider.scrollLeft += 1

      // 마지막 요소까지 갔을 때 첫 번째로 자연스럽게 이동
      if (slider.scrollLeft >= slider.scrollWidth / 2) {
        slider.scrollLeft = 0
      }

      animationFrame = requestAnimationFrame(scroll)
    }

    if (window.innerWidth < 768) {
      animationFrame = requestAnimationFrame(scroll)
    }

    // 이벤트 핸들러 등록
    const handlePause = () => setIsPaused(true)
    const handleResume = () => setIsPaused(false)

    slider.addEventListener('mouseenter', handlePause)
    slider.addEventListener('mouseleave', handleResume)
    slider.addEventListener('touchstart', handlePause)
    slider.addEventListener('touchend', handleResume)

    return () => {
      cancelAnimationFrame(animationFrame)
      slider.removeEventListener('mouseenter', handlePause)
      slider.removeEventListener('mouseleave', handleResume)
      slider.removeEventListener('touchstart', handlePause)
      slider.removeEventListener('touchend', handleResume)
    }
  }, [isPaused])

  return (
    <section
      id="section4"
      className="flex w-full items-center justify-center bg-[#262932] px-[1rem] pb-[6rem] pt-[9rem] lg:pb-0"
    >
      <div className="flex w-full max-w-[72rem] flex-col items-center justify-center">
        {/* 히어로 영역 */}
        <div className="mb-16 flex w-full flex-col text-left lg:p-0">
          <div className="text-black-400 h1">툭스캔을 이용하면,</div>
          <div className="text-blue-primary title1">
            더 나은 품질과 시간 절약까지!
          </div>
          <div className="mt-2 text-black-400 body1">
            잠깐! 500페이지 스캔, <br className="lg:hidden" /> 정말 한장씩 직접
            찍으시려구요...? <br />
            툭스캔을 사용하는게 훨씬 합리적이에요!
            <br /> 그 이유는 바로,
          </div>
        </div>

        {/* 버튼 및 설명 영역 (데스크탑) */}
        <div className="hidden w-full justify-between lg:flex">
          <div className="flex w-full min-w-[20rem] flex-col items-center rounded-t-xl bg-white lg:px-[2rem] lg:pt-[3rem]">
            <div className="flex w-full justify-between">
              {features.map((feature, index) => {
                const isActive = selectedIndex === index
                return (
                  <button
                    key={feature.id}
                    onClick={() => setSelectedIndex(index)}
                    className={`flex flex-col gap-2 text-start transition-colors lg:p-6 ${
                      isActive ? 'text-blue-primary' : 'text-gray-500'
                    }`}
                  >
                    <div className="flex flex-row gap-2 text-xl btn1">
                      <Icon
                        id="barcode-read"
                        width={22}
                        height={22}
                        className={
                          isActive ? 'text-blue-primary' : 'text-gray-300'
                        }
                      />
                      {feature.title}
                    </div>
                    <p className="whitespace-pre-line leading-relaxed body2">
                      {feature.desc}
                    </p>
                  </button>
                )
              })}
            </div>

            {/* 스크린샷 mockup */}
            <div className="mt-16 flex flex-col">
              <div className="flex-1">
                <div className="h-full w-full justify-end rounded-t-lg">
                  <Image
                    src={features[selectedIndex].image || ''}
                    alt="툭스캔 메인화면"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex w-full flex-col">
          {/* 모바일 슬라이더 */}
          <div
            className="overflow-hidden rounded-lg bg-white lg:hidden"
            ref={sliderRef}
            style={{ scrollBehavior: 'smooth' }}
          >
            <div className="flex w-max">
              {/* features 배열을 두 번 반복하여 무한 루프처럼 보이게 함 */}
              {[...features, ...features].map((feature, index) => (
                <div key={index} className="flex-shrink-0 p-4">
                  <div className="h-[26rem] w-[21rem] overflow-hidden p-4">
                    <h3 className="mt-4 flex flex-row items-center text-lg font-bold text-blue-primary">
                      <Icon
                        id="barcode-read"
                        width={22}
                        height={22}
                        className="text-blue-primary"
                      />
                      {feature.title}
                    </h3>
                    <p className="mt-2 whitespace-pre-line text-gray-600">
                      {feature.desc}
                    </p>
                    <div className="mt-[2rem] h-full max-h-[20rem] w-full max-w-[24rem] overflow-hidden rounded-lg">
                      <Image
                        src={feature.mobileImage}
                        alt={feature.title}
                        width={900}
                        height={900}
                        className="flex h-full w-full object-contain"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Merit
