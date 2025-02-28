import { Icon } from '@tookscan/components'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import Document from '../../_assets/image/home/documents.svg'
import MinPrice from '../../_assets/image/home/minPrice.svg'
import Speed from '../../_assets/image/home/speed.svg'

const features = [
  {
    id: 0,
    title: '합법적인 스캔',
    desc: '법률 자료부터 특허 출원까지! \n 툭스캔에서 2년간 꼼꼼히 준비했어요',
    image: Document,
  },
  {
    id: 1,
    title: '업계 최저가 도전',
    desc: '1페이지에 단, 10원! 믿겨지시나요? \n 업계 최저가로 툭스캔을 만나보세요',
    image: MinPrice,
  },
  {
    id: 2,
    title: '빠른신청 & 간편한 결제',
    desc: '시간을 아끼고, 더 큰 가치를 만드세요! \n소중한 시간을 절약하세요',
    image: Speed,
  },
]

const Merit = () => {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const sliderRef = useRef(null)

  useEffect(() => {
    const slider = sliderRef.current as HTMLElement | null
    if (!slider) return
    let animationFrame: number
    let isPaused = false

    // 이벤트 핸들러를 별도의 변수에 할당합니다.
    const handleMouseEnter = () => {
      isPaused = true
    }
    const handleMouseLeave = () => {
      isPaused = false
    }
    const handleTouchStart = () => {
      isPaused = true
    }
    const handleTouchEnd = () => {
      isPaused = false
    }

    if (window.innerWidth < 768) {
      const scroll = () => {
        if (slider) {
          if (!isPaused) {
            slider.scrollLeft += 1
            if (slider.scrollLeft >= slider.scrollWidth / 2) {
              slider.scrollLeft = 0
            }
          }
          animationFrame = requestAnimationFrame(scroll)
        }
      }
      animationFrame = requestAnimationFrame(scroll)

      // 동일한 핸들러를 사용하여 이벤트 리스너를 등록합니다.
      slider.addEventListener('mouseenter', handleMouseEnter)
      slider.addEventListener('mouseleave', handleMouseLeave)
      slider.addEventListener('touchstart', handleTouchStart)
      slider.addEventListener('touchend', handleTouchEnd)
    }

    return () => {
      cancelAnimationFrame(animationFrame)
      if (slider) {
        // 동일한 핸들러 인스턴스를 전달하여 이벤트 리스너를 제거합니다.
        slider.removeEventListener('mouseenter', handleMouseEnter)
        slider.removeEventListener('mouseleave', handleMouseLeave)
        slider.removeEventListener('touchstart', handleTouchStart)
        slider.removeEventListener('touchend', handleTouchEnd)
      }
    }
  }, [])

  return (
    <section
      id="section4"
      className="flex w-full items-center justify-center bg-[#262932] px-[1rem] pb-[4rem] pt-[4rem] md:px-[9rem] md:pb-0"
    >
      <div className="flex w-full flex-col">
        {/* 히어로 영역 */}
        <div className="mb-16 text-start md:p-0">
          <div className="text-black-400 h1">톡스캔을 이용하면,</div>
          <div className="text-blue-primary title1">
            더 나은 품질과 시간 절약까지!
          </div>
          <div className="mt-2 text-black-400 body1">
            잠깐! 500페이지 스캔, <br className="md:hidden" /> 정말 한장씩 직접
            찍으시려구요...? <br />
            툭스캔을 사용하는게 훨씬 합리적이에요!
            <br /> 그 이유는 바로,
          </div>
        </div>

        {/* 버튼 및 설명 영역 (데스크탑) */}
        <div className="hidden w-full items-center justify-center md:flex">
          <div className="flex w-full min-w-[20rem] max-w-[70rem] flex-col items-center rounded-t-xl bg-white md:px-[2rem] md:pt-[3rem]">
            <div className="flex justify-between">
              {features.map((feature, index) => {
                const isActive = selectedIndex === index
                return (
                  <button
                    key={feature.id}
                    onClick={() => setSelectedIndex(index)}
                    className={`flex flex-col gap-2 text-start transition-colors md:p-6 ${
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
                <div className="h-full w-full max-w-[60rem] justify-end rounded-t-lg bg-[#C2DCFF]">
                  <Image
                    src={features[selectedIndex].image || ''}
                    alt="톡스캔 메인화면"
                    className="h-full w-full justify-end object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 모바일 슬라이더 */}
        <div
          className="overflow-hidden rounded-lg bg-white md:hidden"
          ref={sliderRef}
          style={{ scrollBehavior: 'smooth' }}
        >
          <div className="flex w-max">
            {features.map((feature) => (
              <div key={feature.id} className="flex-shrink-0 p-4">
                <div className="h-[26rem] w-[21rem] overflow-hidden p-4">
                  <h3 className="mt-4 flex flex-row items-center text-lg font-bold text-blue-primary">
                    <Icon
                      id="barcode-read"
                      width={22}
                      height={22}
                      className={'text-blue-primary'}
                    />
                    {feature.title}
                  </h3>
                  <p className="mt-2 whitespace-pre-line text-gray-600">
                    {feature.desc}
                  </p>
                  <div className="mt-[2rem] h-full max-h-[16rem] w-full max-w-[20rem] justify-end overflow-hidden rounded-lg bg-[#C2DCFF]">
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      width={900}
                      height={900}
                      className="mt-[1.8rem] flex h-full w-full overflow-hidden"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Merit
