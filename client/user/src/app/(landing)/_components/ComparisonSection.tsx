// pages/index.tsx
import Table from '../_assets/image/table.svg'
import LowPrice from '../_assets/image/low-price.svg'
import Image from 'next/image'
import Fast from '../_assets/image/fast.svg'
import TablePc from '../_assets/image/tablePc.svg'
import LowPricePc from '../_assets/image/low-price-pc.svg'
import FastPc from '../_assets/image/fastPc.svg'

export default function Page() {
  return (
    <div className="bg-white px-6 py-14 lg:px-10">
      <div className="mb-12 flex flex-col items-center justify-center gap-2">
        <div className="text-blue-primary btn1 flex w-full flex-col items-center justify-center">
          비교할수록 툭스캔
        </div>
        <div className="flex w-full flex-col items-center justify-center text-center text-[1.75rem] font-bold lg:text-[2.235rem]">
          가격과 품질 <br /> 꼭 비교해주세요!
        </div>
        <div className="text-black-700 lg:h3 text-center text-[1rem]">
          툭스캔은 더 빠르고, 더 저렴합니다.
        </div>
      </div>
      <div>
        {/* 모바일과 PC에서 다른 테이블 이미지 사용 */}
        <div className="mb-8">
          <Image src={Table} alt="table" className="w-full lg:hidden" />
          <Image src={TablePc} alt="table" className="hidden w-full lg:block" />
        </div>
        {/* 모바일에서는 세로 배치, PC에서는 가로 배치 */}
        <div className="flex w-full flex-col gap-4 lg:gap-8">
          <div className="w-full">
            {/* 모바일과 PC에서 다른 가격 이미지 사용 */}
            <Image src={LowPrice} alt="price" className="w-full lg:hidden" />
            <Image
              src={LowPricePc}
              alt="price"
              className="hidden w-full lg:block"
            />
          </div>
          <div className="w-full">
            <Image src={Fast} alt="fast" className="w-full lg:hidden" />
            <Image src={FastPc} alt="fast" className="hidden w-full lg:block" />
          </div>
        </div>
      </div>
    </div>
  )
}
