import { Icon } from '@tookscan/components'

const steps = [
  {
    step: 'STEP 01',
    text: '주문서를 작성해요',
    icon: (
      <Icon
        id="clipboard-check"
        className="h-[3.5rem] w-[3.5rem] text-gray-400"
      />
    ),
  },
  {
    step: 'STEP 02',
    text: '툭스캔 주소로 책을 발송해요',
    icon: (
      <Icon
        id="book-delivery"
        className="h-[3.5rem] w-[3.5rem] text-gray-400"
      />
    ),
  },
  {
    step: 'STEP 03',
    text: '책이 도착하면 비용을 결제해요',
    icon: (
      <Icon
        id="simple-payment"
        className="h-[3.5rem] w-[3.5rem] text-gray-400"
      />
    ),
  },
  {
    step: 'STEP 04',
    text: '완료된 PDF 파일을 확인해요',
    icon: (
      <Icon
        id="scan-complete"
        className="h-[3.5rem] w-[3.5rem] text-gray-400"
      />
    ),
  },
]

export default function HowItWorksSection() {
  return (
    <section className="flex flex-col items-center bg-white px-6 py-14">
      <h2 className="mb-3 text-center text-[1.75rem] font-bold text-gray-800">
        툭스캔, 쉽게 이용해요
      </h2>
      <div className="text-black-700 mb-8 text-center text-[1rem]">
        카카오 알림톡으로
        <br />전 과정을 손쉽게 안내해 드려요
      </div>

      <div className="flex w-full max-w-md flex-col gap-6">
        {steps.map((step, i) => (
          <div key={i} className="flex items-start gap-4">
            {/* Icon */}
            <div className="flex-shrink-0 pt-1">{step.icon}</div>

            {/* Content */}
            <div className="flex-1">
              <div className="btn2 text-blue-primary mb-1 w-fit rounded-full bg-[#F2F7FF] px-3 py-1">
                {step.step}
              </div>
              <div className="h3 text-[#1F45AA]">{step.text}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom note */}
      <div className="mt-8 w-full max-w-md rounded-lg bg-[#F9F9FA] p-3 ">
        <div className="flex items-start gap-2">
          <Icon
            id="alert"
            className="mt-0.5 h-[1.5rem] w-[1.5rem] flex-shrink-0 text-gray-500"
          />
          <div className="text-black-600 caption1">
            <div>선택한 옵션에 따라 책을 돌려받을 수 있어요.</div>
            <div>최종 견적은 사무실 도착 후 책정됩니다.</div>
          </div>
        </div>
      </div>
    </section>
  )
}
