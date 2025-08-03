// pages/index.tsx
import Table from '../_assets/image/table.svg'
import LowPrice from '../_assets/image/low-price.svg'
import Image from 'next/image'
import Fast from '../_assets/image/fast.svg'

export default function Page() {
  return (
    <div className="px-6 py-14">
      <div className="mb-12 flex flex-col items-center justify-center gap-2">
        <div className="text-blue-primary btn1 flex w-full flex-col items-center justify-center">
          비교할 수록 툭스캔
        </div>
        <div className="flex w-full flex-col items-center justify-center text-center text-[1.75rem] font-bold">
          가격과 품질, <br /> 꼭 비교해주세요!
        </div>
        <div className="text-black-700 text-center text-[1rem]">
          툭스캔은 더 빠르고, 더 저렴합니다.
        </div>
      </div>
      <div>
        <Image src={Table} alt="table" className="mb-8 w-full justify-center" />
        <Image
          src={LowPrice}
          alt="price"
          className="mb-4 w-full justify-center"
        />
        <div className="w-full">
          <Image src={Fast} alt="fast" className="w-full" />
        </div>
      </div>
    </div>
  )
}
