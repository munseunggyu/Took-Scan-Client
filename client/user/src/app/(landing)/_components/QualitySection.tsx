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
        <div className="mb-2 flex w-full justify-center rounded-2xl bg-[#F1F5F9] pt-2 shadow">
          <Image
            src={quality1}
            alt="최고 품질 제공"
            className="h-auto w-full rounded-2xl"
          />
        </div>
        <div className="body2 text-text-alternative">
          스캔 퀄리티가 가장 중요한 상황에서 어느 장비가 실제 현장에 들어가는지
          꼼꼼하게 비교해보세요. 저희는 최상급 장비만 사용합니다.
        </div>
      </div>

      {/* 2. 99% 품질인식률 */}
      <div className="mb-8 w-full">
        <div className="h2 text-text-normal mb-4">
          정확도 99% 글자인식과
          <br />
          검색 기능 지원
        </div>
        <div className="mb-2 flex justify-center rounded-2xl bg-[#F1F5F9] p-4 shadow">
          <Image src={quality2} alt="99% 품질인식" className="h-auto w-full" />
        </div>
        <div className="body2 text-text-alternative">
          스캔된 결과에서 바로 검색 및 복사가 되고,
          <br />
          원하는 문장만 PDF로 추출하거나 텍스트로 저장하는 기능도 지원합니다.
        </div>
      </div>

      {/* 3. 투명한 가격 */}
      <div className="w-full">
        <div className="h2 text-text-normal mb-4">
          전국 최저가 보장
          <br />
          투명하고 합리적인 가격
        </div>
        <div className="mb-2 flex justify-center rounded-2xl bg-[#F1F5F9] shadow">
          <Image
            src={quality3}
            alt="투명한 가격"
            className="h-auto w-full rounded-2xl"
          />
        </div>
        <div className="body2 text-text-alternative">
          툭스캔은 제작사가 직접가의 정찰제 정책을 고수하고 있어요.
          <br />
          비교해보시면 더 합리적임을 알 수 있습니다.
        </div>
      </div>
    </section>
  )
}
