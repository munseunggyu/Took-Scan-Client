import Image from 'next/image'
import TookBg from '../../_assets/image/home/tookbg.svg'

export const PriceHero = () => {
  return (
    <section
      id="section1"
      className="py-w-full relative flex items-center overflow-hidden bg-[#262932] py-6 md:py-20 lg:py-32"
    >
      <Image
        src={TookBg}
        alt="툭스캔"
        className="absolute left-0 top-0 z-0 w-24 rotate-[-15deg] object-cover md:w-52 lg:w-80"
      />
      <div className="relative z-10 flex w-full flex-row items-center justify-center gap-[4rem]">
        <div className="title1 text-center text-white">
          툭스캔의 가격은 얼마인가요?
        </div>
      </div>
    </section>
  )
}
