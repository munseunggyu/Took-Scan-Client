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
  const sliderRef = useRef<HTMLDivElement | null>(null)
  const [isPaused, setIsPaused] = useState(false)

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
    <section className="flex w-full items-center justify-center bg-[#262932] px-[1rem] pb-[4rem] pt-[4rem] md:px-[9rem] md:pb-0">
      <div className="flex w-full flex-col">
        {/* 모바일 슬라이더 */}
        <div
          className="overflow-hidden rounded-lg bg-white md:hidden"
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
