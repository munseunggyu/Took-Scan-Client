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
      title: '주문 작성',
    },
    {
      title: '책 배송',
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
      <p>단계 미리보기</p>
      <ul className="flex list-none justify-between gap-1 p-0">
        {steps.map((step, index) => (
          <li
            key={index}
            className={clsx(
              'flex-1 space-y-0.5 rounded-lg border px-2 py-1',
              index === 0 && 'border-blue-primary text-blue-primary'
            )}
          >
            <span className="text-blue-primary caption2">Step {index + 1}</span>
            <p className="btn1">{step.title}</p>
          </li>
        ))}
      </ul>
      <p className="caption2 text-text-alternative text-right">
        *선택한 옵션에 따라 책을 돌려받을 수 있어요.
      </p>
    </div>
  )
}
