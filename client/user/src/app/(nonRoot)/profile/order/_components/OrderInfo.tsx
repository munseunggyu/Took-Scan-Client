'use client'

import type { OrderDetail } from '@/types'
import { Button } from '@tookscan/components'
import { useRouter } from 'next/navigation'

function formatPhoneNumber(phoneNumber: string): string {
  if (phoneNumber.length === 10) {
    return `${phoneNumber.slice(0, 3)}-${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6)}`
  } else if (phoneNumber.length === 11) {
    return `${phoneNumber.slice(0, 3)}-${phoneNumber.slice(3, 7)}-${phoneNumber.slice(7)}`
  }
  return phoneNumber
}

interface OrderInfoProps {
  order: OrderDetail
}

export function OrderInfo({ order }: OrderInfoProps) {
  const router = useRouter()

  const onEdit = () => {
    router.push(`/profile/order/${order.id}/edit-info`)
  }

  return (
    <>
      <div className="mb-4 flex items-center gap-2">
        <h3 className="text-text-normal btn1">주문 정보</h3>
        {order.order_status === 'APPLY_COMPLETED' && (
          <button type="button" onClick={onEdit}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="17"
              height="17"
              fill="none"
              viewBox="0 0 17 17"
            >
              <rect
                width="3.952"
                height="9.484"
                x="7.238"
                y="11.746"
                fill="#ADB3BE"
                rx="0.79"
                transform="rotate(-135 7.238 11.746)"
              ></rect>
              <path
                fill="#ADB3BE"
                d="M3.934 12.542a.25.25 0 0 1-.305-.304L4.224 9.9a.25.25 0 0 1 .42-.116l1.742 1.743a.25.25 0 0 1-.115.42z"
              ></path>
            </svg>
          </button>
        )}
      </div>

      <div className="flex flex-col gap-y-2">
        <div className="flex min-w-max items-center">
          <div className="mr-6 flex">
            <p className="text-text-alternative body2 mr-2 min-w-[60px]">
              전화번호
            </p>
            <span className="text-text-normal body2">
              {formatPhoneNumber(order.phone_number)}
            </span>
          </div>
        </div>
        <div className="flex min-w-max items-center">
          <div className="mr-6 flex">
            <p className="text-text-alternative body2 mr-2 min-w-[60px]">
              이메일
            </p>
            <span className="text-text-normal body2">{order.email}</span>
          </div>
        </div>
        {order.address.address_name && (
          <div className="flex min-w-max items-center">
            <div className="mr-6 flex">
              <p className="text-text-alternative body2 mr-2 min-w-[60px]">
                주소
              </p>
              <span className="text-text-normal body2">
                {order.address.address_name} {order.address.address_detail}
              </span>
            </div>
          </div>
        )}
        {order.delivery_request && (
          <div className="flex min-w-max items-center">
            <div className="flex">
              <p className="text-text-alternative body2 mr-2 min-w-[60px]">
                요청사항
              </p>
              <span className="text-text-normal body2">
                {order.delivery_request}
              </span>
            </div>
          </div>
        )}
      </div>
      {order.receipt_url && (
        <Button
          type="button"
          variant="primary"
          size="md"
          className="mt-3 w-full"
          onClick={() => window.open(order.receipt_url as string, '_blank')}
        >
          배송 조회
        </Button>
      )}
    </>
  )
}
