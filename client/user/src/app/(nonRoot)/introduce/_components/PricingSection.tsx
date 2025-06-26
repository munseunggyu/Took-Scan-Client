const ComparisonTable = () => {
  const comparisonData = [
    {
      category: '가격',
      competitor: '1장당 15원',
      ours: '1장당 10원',
    },
    {
      category: '스캔\n퀄리티',
      competitor: '일반 스캐너 사용\n일정하지 않은 화질\n불법복제방지시스템X',
      ours: '전문 스캐너 사용\n최대 600dpi 고화질\n워터마크 자체시스템O',
    },
    {
      category: '주문\n방법',
      competitor: '직접 계좌이체\n바로 처리되지않고\n확인될때까지 대기',
      ours: '간편결제 시스템\n접수 시 자동으로\n전산화되어 처리',
    },
    {
      category: '과정\n확인',
      competitor: '진행상황\n확인하기 어려움',
      ours: '자체 시스템\n진행 과정 실시간 공유\n알림톡도 발송',
    },
    {
      category: '주문\n수정',
      competitor: '업체에 직접 연락해서\n관리자에게 수정 요청',
      ours: '책 도착 전까지\n직접 수정 가능',
    },
  ]

  return (
    <div className="mt-4 overflow-hidden rounded-lg border border-gray-200 bg-white">
      <div className="flex">
        <div className="bg-black-100 w-[3.625rem]" />
        <div className="bg-black-100 btn2 flex-1 p-3 text-center text-gray-600">
          타사
        </div>
        <div className="btn2 flex-1 bg-blue-200 p-3 text-center text-[#1F45AA]">
          툭스캔
        </div>
      </div>
      {comparisonData.map((item, index) => (
        <div
          key={item.category}
          className={`flex ${index < comparisonData.length - 1 ? 'border-b border-gray-200' : ''}`}
        >
          <div className="bg-black-50 btn2 text-black-800 flex w-[3.625rem] items-center justify-center whitespace-pre-line p-3 text-center">
            {item.category}
          </div>
          <div className="caption1 flex flex-1 items-center justify-center whitespace-pre-line p-3 text-center text-gray-500">
            {item.competitor}
          </div>
          <div className="btn2 bg-blue-secondary text-blue-dark flex flex-1 items-center justify-center whitespace-pre-line p-3 text-center">
            {item.ours}
          </div>
        </div>
      ))}
    </div>
  )
}

const DeliveryFeeTable = () => {
  const feeData = [
    { weight: '0~5kg', price: '3,000원' },
    { weight: '5~10kg', price: '4,000원' },
    { weight: '10~15kg', price: '5,000원' },
  ]
  return (
    <div className="mt-4 overflow-hidden rounded-lg border border-gray-200 bg-white">
      <div className="btn2 grid grid-cols-2">
        <div className="bg-blue-200 p-3 text-center font-bold text-[#1F45AA]">
          무게
        </div>
        <div className="bg-blue-200 p-3 text-center font-bold text-[#1F45AA]">
          가격
        </div>
      </div>
      {feeData.map((item, index) => (
        <div
          key={item.weight}
          className={`grid grid-cols-2 ${index < feeData.length - 1 ? 'border-b border-gray-200' : ''}`}
        >
          <div className="caption1 text-black-800 flex items-center justify-center p-3 text-center">
            {item.weight}
          </div>
          <div className="caption1 text-black-800s flex items-center justify-center p-3 text-center font-bold">
            {item.price}
          </div>
        </div>
      ))}
    </div>
  )
}

export const PricingSection = () => {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-2xl rounded-lg bg-white p-6 shadow-sm">
        <div className="mb-6 text-start">
          <h2 className="h2">
            퀄리티는 더 높고
            <br />
            가격은 더 낮아요
          </h2>
        </div>

        <div className="mb-8">
          <p className="body2 text-black-800 mb-3 flex items-start">
            <span className="bg-black-800 mr-1 mt-2 h-1 w-1 flex-shrink-0 rounded-full" />
            <span>어디서든 편하게 주문하세요.</span>
          </p>
          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
            <div className="grid grid-cols-2">
              <div className="btn2 bg-black-100 p-3 text-center text-gray-600">
                오프라인
              </div>
              <div className="btn2 bg-blue-200 p-3 text-center text-[#1F45AA]">
                온라인
              </div>
            </div>
            <div className="btn2 grid grid-cols-2">
              <div className="p-4 text-center text-gray-500">
                직접 찾아서 방문
                <br />
                독점으로 높은 가격
              </div>
              <div className="bg-blue-secondary text-blue-dark p-4 text-center font-bold">
                언제 어디서나 쉽게 주문
                <br />
                합리적인 가격
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <p className="body2 text-black-800 mb-3 flex items-start">
            <span className="bg-black-800 mr-1 mt-2 h-1 w-1 flex-shrink-0 rounded-full" />
            <span>온라인 업체 중에서도 제일 뛰어나요.</span>
          </p>
          <ComparisonTable />
          <p className="caption1 text-black-600 mt-2">
            *툭스캔에서 사용하는 전문 스캐너는{' '}
            <a
              href="https://estore.kr.canon/estore/detailview/27354?_gl=1*bopi18*_gcl_au*MjEwNTg4NTI0Ny4xNzUwNjc2OTY0*_ga*NTAwNzAzMDU4LjE3NTA2NzY5NjQ.*_ga_78196CM9VX*czE3NTA2NzY5NjQkbzEkZzAkdDE3NTA2NzY5NjQkajYwJGwwJGgw"
              target="_blank"
              rel="noopener noreferrer"
              className="border-black-600 text-black-600 border-b"
            >
              여기
            </a>
            서 확인할 수 있어요.
          </p>
        </div>

        <div>
          <p className="body2 text-black-800 mb-3 flex items-start">
            <span className="bg-black-800 mr-1 mt-2 h-1 w-1 flex-shrink-0 rounded-full" />
            <span>
              택배비 부담을 줄여드리기 위해 <br />
              택배사와 제휴해서
              <span className="font-bold"> 마진없는 최저가</span>로 맞췄어요.
            </span>
          </p>
          <DeliveryFeeTable />
          <p className="text-black-600 caption1 mt-2">
            *툭스캔 제휴업체는 한진택배에요.
          </p>
        </div>
      </div>
    </section>
  )
}
