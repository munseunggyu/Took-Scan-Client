import Image from 'next/image'
import TookBg from '../../_assets/image/home/tookbg.svg'

export const Hero = () => {
  return (
    <section
      id="section1"
      className="py-w-full relative flex items-center overflow-hidden bg-[#262932] py-6 md:py-20 lg:py-32"
    >
      <Image
        src={TookBg}
        alt="툭스캔"
        className="absolute left-0 top-0 z-0 w-40 rotate-[-15deg] object-cover md:w-72 lg:w-96"
      />
      <div className="relative z-10 flex w-full flex-row justify-center gap-[4rem] lg:items-center lg:justify-center">
        <div className="text-start text-white title1 lg:text-center">
          가벼운 나의 전공책, <br /> 툭스캔과 함께라면
          <br className="flex lg:hidden" /> 당신의 일상이 새로워질거예요
        </div>
      </div>
    </section>
  )
}
