import quality1 from '../_assets/image/quality1.svg'
import quality2 from '../_assets/image/quality2.svg'
import quality3 from '../_assets/image/quality3.svg'
import Image from 'next/image'

export default function QualitySection() {
  return (
    <section className="flex flex-col items-center bg-white px-6 py-14">
      {/* 상단 안내문 */}
      <div className="text-blue-primary btn1 mb-1 text-center">
        온라인/비대면 동종업계 기준
      </div>
      <h2 className="title2 text-text-normal mb-10">
        퀄리티는 최고
        <br />
        가격은 최저
      </h2>

      {/* 1. 품질 제공 */}
      <div className="mb-8 w-full">
        <div className="h2 text-text-normal mb-4">
          PDF 스캔 전문 장비로
          <br />
          최상의 품질 제공
        </div>
        <div className="mb-2 flex h-[16.25rem] w-full justify-center rounded-2xl bg-[#F1F5F9] pt-2 shadow">
          <Image
            src={quality1}
            alt="최고 품질 제공"
            className="h-auto w-full rounded-2xl"
          />
        </div>
        <div className="body2 text-text-alternative">
        스캔을 맡겼다가 화질 저하로 실망하신 적 있나요? <br/>
        최대 화질 600DPI를 보장하는 툭스캔을 사용해보세요.
        </div>
      </div>

      {/* 2. 99% 품질인식률 */}
      <div className="mb-8 w-full">
        <div className="h2 text-text-normal mb-4">
          정확도 99% 글자인식과
          <br />
          검색 기능 지원
        </div>
        <div className="mb-2 flex h-[16.25rem] justify-center rounded-2xl bg-[#F1F5F9] p-4 shadow">
          <Image src={quality2} alt="99% 품질인식" className="h-auto w-full" />
        </div>
        <div className="body2 text-text-alternative">
          스캔보다 전자책 사는 것이 더 낫겠다고요? <br /> 툭스캔은 정확도 99%의
          글자 인식기능과 텍스트를 검색할 수 있는 기능을 지원하고 있어요.
        </div>
      </div>

      {/* 3. 투명한 가격 */}
      <div className="w-full">
        <div className="h2 text-text-normal mb-4">
          전국 최저가 보장
          <br />
          투명하고 합리적인 가격
        </div>
        <div className="mb-2 flex h-[16.25rem] justify-center rounded-2xl bg-[#F1F5F9] shadow">
          <Image
            src={quality3}
            alt="투명한 가격"
            className="w-full rounded-2xl"
          />
        </div>
        <div className="body2 text-text-alternative">
          툭스캔은 택배사와 제휴하여 정찰제를 운영하고 있어요. 비용을 최소화하고
          합리적인 가격을 제공해요.
        </div>
      </div>
    </section>
  )
}
