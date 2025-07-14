import { Icon } from '@tookscan/components'

const steps = [
  {
    label: 'Step 1',
    text: '주문 작성',
    icon: <Icon id="clipboard-check" className="h-10 w-10" />,
  },
  {
    label: 'Step 2',
    text: '책 발송',
    icon: <Icon id="book-delivery" className="h-10 w-10" />,
  },
  {
    label: 'Step 3',
    text: '간편 결제',
    icon: <Icon id="simple-payment" className="h-10 w-10" />,
  },
  {
    label: 'Step 4',
    text: '스캔 완료',
    icon: <Icon id="scan-complete" className="h-10 w-10" />,
  },
]

export default function HowItWorksSection() {
  return (
    <section className="flex flex-col items-center bg-white px-6 py-14">
      <div className="btn1 text-blue-primary mb-2 text-center">
        (기존) 책만 보내주시면
        <br />
        나머지는 저희가 해결해드릴게요
      </div>
      <h2 className="title2 mb-10 text-center text-gray-800">
        가볍게 꺼내 쓰는 나만의 PDF
      </h2>
      <div className="relative w-full">
        {/* 세로 라인 */}
        <div className="absolute bottom-8 left-11 top-8 z-0 w-px border-l-2 border-dashed border-blue-100" />
        <ol className="relative z-10 flex flex-col gap-4">
          {steps.map((step, i) => (
            <li key={i} className="flex items-center gap-3">
              {/* Step Number */}
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-blue-800 shadow-sm">
                {i + 1}
              </div>
              {/* Card */}
              <div
                className="flex min-h-[4.0625rem] flex-1 items-center justify-between rounded-xl bg-white px-6 py-4 shadow"
                style={{
                  boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
                }}
              >
                <div>
                  <div className="caption1 text-blue-primary">{step.label}</div>
                  <div className="h3 text-gray-800">{step.text}</div>
                </div>
                <div>{step.icon}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="caption1 text-text-alternative mt-4">
        * 선택한 옵션에 따라 혜택 및 특전이 달라질 수 있어요.
      </div>
    </section>
  )
}
