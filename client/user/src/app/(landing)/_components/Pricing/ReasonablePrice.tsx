import { Icon } from '@tookscan/components'

const ReasonablePrice = () => {
  return (
    <section
      id="section2"
      className="bg-[#262932] py-[4rem] text-white md:py-[6.25rem]"
    >
      <div className="mx-auto w-full max-w-3xl px-4 text-center">
        {/* 상단 타이틀 */}
        <h2 className="mb-8 text-2xl font-bold sm:text-3xl">
          툭스캔은 업계 최저 가격으로
          <br className="hidden sm:block" />
          합리적인 스캔을 제공해요
        </h2>

        {/* 흰색 박스 */}
        <div className="relative mx-auto w-full max-w-xl rounded-lg bg-white p-6 shadow-lg">
          {/* 상단 뱃지 */}
          <div className="flex justify-center">
            <div className="mb-4 flex items-center justify-center rounded-full bg-[#262932] px-3 py-1 text-sm font-semibold text-yellow-300">
              🚨 업계 최저 가격 🚨
            </div>
          </div>

          {/* 스캔 가격 타이틀 */}
          <h3 className="mb-4 text-center text-2xl font-bold text-black">
            스캔가격
          </h3>

          {/* 가격 옵션 */}
          <div className="flex justify-center space-x-2">
            <div className="flex w-full flex-col items-center justify-center rounded-md bg-blue-secondary p-8 font-bold">
              <div className="text-sm text-gray-400">페이지당</div>
              <div className="text-lg text-blue-600">10원</div>
            </div>
            <div className="flex w-full flex-col items-center justify-center rounded-md bg-blue-secondary p-4 font-bold">
              <div className="flex items-center text-sm text-black">
                OCR
                <div className="group relative ml-1 inline-block">
                  <Icon id="infoCircle" width={16} height={16} />
                  <div className="absolute bottom-full left-1/2 hidden w-fit -translate-x-1/2 -translate-y-1 whitespace-nowrap rounded bg-gray-800 p-2 text-xs font-normal text-white group-hover:block">
                    OCR은 이미지 속 텍스트를 추출하여 Ctrl + F 검색이 가능하도록
                    변환하는 기술입니다.
                  </div>
                </div>
              </div>
              <div className="text-lg text-blue-600">무료</div>
            </div>
          </div>

          <div className="my-4 text-center text-sm text-gray-500">
            기본재단비 1,000원
          </div>

          {/* 구분선 */}
          <div className="my-4 border-t border-gray-200"></div>

          {/* 가격 리스트 */}
          <div className="space-y-3 text-gray-700">
            <div className="flex justify-between py-2 text-lg font-medium">
              <span className="text-black">
                재단 <span className="text-xs text-gray-400">권당</span>
              </span>
              <span className="text-black">1,000원</span>
            </div>
            <div className="border-t border-gray-200"></div>
            <div className="flex justify-between py-2 text-lg font-medium">
              <span className="text-black">
                복원 <span className="text-xs text-gray-400">권당</span>
              </span>
            </div>
            <div className="flex justify-between py-2 text-lg font-medium">
              <span className="flex items-center text-black">
                스프링 제본
                <div className="group relative ml-1 inline-block">
                  <Icon id="infoCircle" width={16} height={16} />
                  <div className="absolute bottom-full left-1/2 hidden w-fit -translate-x-1/2 -translate-y-1 whitespace-nowrap rounded bg-gray-800 p-2 text-xs text-white group-hover:block">
                    400페이지를 초과하는 경우, 페이지당 10원이 추가됩니다.
                  </div>
                </div>
              </span>
              <span className="text-black">3,000원</span>
            </div>
            <div className="flex justify-between py-2 text-lg font-medium">
              <span className="flex items-center text-black">
                떡 제본
                <div className="group relative ml-1 inline-block">
                  <Icon id="infoCircle" width={16} height={16} />
                  <div className="absolute bottom-full left-1/2 hidden w-fit -translate-x-1/2 -translate-y-1 whitespace-nowrap rounded bg-gray-800 p-2 text-xs text-white group-hover:block">
                    500페이지를 초과하거나, 양장본인 도서는 이용이 불가합니다.
                  </div>
                </div>
              </span>
              <span className="text-black">4,000원</span>
            </div>
            <div className="border-t border-gray-200"></div>
            <div className="flex justify-between py-2 text-lg font-medium">
              <span className="flex items-center text-black">
                반환 배송비
                <div className="group relative ml-1 inline-block">
                  <Icon id="infoCircle" width={16} height={16} />
                  <div className="absolute bottom-full left-1/2 hidden w-fit -translate-x-1/2 -translate-y-1 whitespace-nowrap rounded bg-gray-800 p-2 text-xs text-white group-hover:block">
                    반환 배송비는 책의 무게와 배송되는 지역에 따라 차이가 있을
                    수 있습니다.
                  </div>
                </div>
              </span>
              <span className="text-black">2,500원</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ReasonablePrice
