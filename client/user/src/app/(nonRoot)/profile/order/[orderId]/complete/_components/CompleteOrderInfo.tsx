'use client'
import type { OrderDetail } from '@/types'
import { Divider, Icon } from '@tookscan/components'
import { useCopy } from '@tookscan/hooks'
import { formatWon, restoreOptions } from '@tookscan/utils'
import { useRouter } from 'next/navigation'

export function CompleteOrderInfo({ order }: { order: OrderDetail }) {
  const router = useRouter()
  const copy = useCopy()

  // order가 null인 경우 처리
  if (!order) {
    return (
      <div className="flex items-center justify-center p-8">
        <p className="text-text-alternative">주문 정보를 불러올 수 없습니다.</p>
      </div>
    )
  }

  const moveToDetail = () => {
    router.push(`/profile/order/${order.id}`)
  }
  return (
    <div>
      <div className="flex justify-between">
        <div className="space-y-0.5">
          <h3 className="h3">주문정보</h3>
          <p className="caption1 text-text-alternative">
            {order.order_date} 주문완료
          </p>
        </div>
        <button
          type="button"
          className="caption1 text-text-alternative flex items-center gap-[2px]"
          onClick={moveToDetail}
        >
          상세보기
          <Icon
            width={12}
            height={12}
            id="arrow"
            className={'rotate-[-90deg]'}
          />
        </button>
      </div>
      <div className="mt-2 rounded-xl border p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="btn1 flex items-center gap-[2px]">
            {order.order_number}
            <button
              onClick={() => copy(order.order_number, '주문번호를 복사했어요')}
            >
              <Icon width={9} height={11} id="duplicate-2" />
            </button>
          </span>
        </div>
        <ul
          className="body2 text-text-alternative list-none p-0"
          onClick={moveToDetail}
        >
          {order.documents?.slice(0, 5).map((document, index) => (
            <li key={index} className="">
              <div className="w-full truncate">
                {document.name} / {formatWon(document.page_count, false)}P /{' '}
                {document.recovery_option === 'SPRING'
                  ? '스프링 제본'
                  : restoreOptions().find(
                      (option) => option.type === document.recovery_option
                    )?.label}{' '}
                / {document.is_ocr_enabled ? 'OCR 사용' : 'OCR 미사용'}
              </div>
            </li>
          ))}
          {order.documents?.length > 5 && (
            <li>
              <p>외 {order.documents?.length - 5}권</p>
            </li>
          )}
        </ul>
        <Divider className="my-3" />
        <div className="h3 flex justify-between">
          <span>예상금액</span>
          <span>
            <span className="text-error">
              {formatWon(order.payment_total, false)}
            </span>
            원
          </span>
        </div>
      </div>
    </div>
  )
}
