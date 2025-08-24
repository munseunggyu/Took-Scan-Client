'use client'
import { useOrderDetail } from '@/api'
import clsx from 'clsx'

export function CompleteOrderStepSection({ orderId }: { orderId: string }) {
  const { data } = useOrderDetail(orderId)

  if (!data) {
    return null
  }

  //   빈 배열 4개
  const steps = [
    {
      title: '주문 완료',
    },
    {
      title: '책 보내기',
    },
    {
      title: '간편 결제',
    },
    {
      title: '스캔 완료',
    },
  ]

  return (
    <div className="space-y-2">
      <ul className="flex list-none justify-between gap-1 p-0 lg:gap-3">
        {steps.map((step, index) => (
          <li
            key={index}
            className={clsx(
              'flex-1 space-y-0.5 rounded-lg border px-2 py-1',
              index === 0
                ? 'border-blue-primary text-blue-primary bg-[#F2F7FF]'
                : 'text-text-normal border-gray-200 bg-white'
            )}
          >
            <span
              className={clsx(
                'caption1',
                index === 0 ? 'text-blue-primary' : 'text-blue-primary'
              )}
            >
              Step {index + 1}
            </span>
            <p
              className={clsx(
                'btn1',
                index === 0 ? 'text-blue-primary' : 'text-text-normal'
              )}
            >
              {step.title}
            </p>
          </li>
        ))}
      </ul>
      <p className="caption2 text-text-alternative text-left">
        *선택한 옵션에 따라 책을 돌려받을 수 있어요.
      </p>
    </div>
  )
}
