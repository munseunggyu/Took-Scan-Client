'use client'

import type { OrderDetail } from '@/types'

interface DiscountCouponSectionProps {
  order: OrderDetail
}

export const DiscountCouponSection = function DiscountCouponSection({
  order,
}: DiscountCouponSectionProps) {
  return (
    <section className="mb-8">
      <h2 className="text-text-normal h3 mb-4">할인 쿠폰</h2>
      {order.coupon_name ? (
        <div className="bg-blue-secondary flex h-[46px] items-center justify-center gap-1 rounded-md px-3 py-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            fill="none"
            viewBox="0 0 14 14"
          >
            <path
              fill="#5592FC"
              d="M4.143 3.56a.526.526 0 0 1 0 1.044l-.053.003h-.006a.525.525 0 0 1 0-1.05h.006z"
            ></path>
            <path
              fill="#5592FC"
              fillRule="evenodd"
              d="M7.104.65c.1.021.194.07.268.144l5.011 5.011.001.002.111.123a1.693 1.693 0 0 1-.111 2.262v.001L8.2 12.375a1.694 1.694 0 0 1-2.27.112l-.123-.112-5.01-5.004a.53.53 0 0 1-.154-.372V1.166l.002-.054A.525.525 0 0 1 1.168.64H7zM1.693 6.78l4.857 4.853.047.042a.64.64 0 0 0 .653.097.7.7 0 0 0 .208-.14L11.64 7.45a.643.643 0 0 0 0-.902L6.783 1.69h-5.09z"
              clipRule="evenodd"
            ></path>
          </svg>
          <span className="btn1 text-blue-primary">
            {order.coupon_type === 'AMOUNT' && order.coupon_price
              ? `${order.coupon_price.toLocaleString()}원`
              : order.coupon_type === 'DELIVERY_PRICE_FREE'
                ? '배송비'
                : order.coupon_type === 'PERCENTAGE'
                  ? `${order.coupon_percentage}%`
                  : ''}{' '}
            할인 쿠폰 적용 중이에요
          </span>
        </div>
      ) : (
        <div className="bg-black-100 flex h-[46px] items-center justify-center gap-1 rounded-md px-3 py-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="14"
            fill="none"
            viewBox="0 0 15 14"
          >
            <path
              fill="#ADB3BE"
              d="M4.641 3.56a.526.526 0 0 1 0 1.044l-.053.003h-.006a.525.525 0 0 1 0-1.05h.006z"
            ></path>
            <path
              fill="#ADB3BE"
              fillRule="evenodd"
              d="M7.602.65c.1.021.194.07.268.144l5.011 5.011.001.002.111.123a1.69 1.69 0 0 1-.111 2.262v.001l-4.184 4.182a1.694 1.694 0 0 1-2.27.112l-.123-.112-5.01-5.004a.53.53 0 0 1-.154-.372V1.166l.002-.054A.525.525 0 0 1 1.666.64h5.833zM2.191 6.78l4.857 4.853.047.042a.64.64 0 0 0 .653.097.6.6 0 0 0 .208-.14l4.182-4.182a.64.64 0 0 0 0-.902L7.281 1.69h-5.09z"
              clipRule="evenodd"
            ></path>
          </svg>
          <span className="btn1 text-text-alternative">
            적용한 쿠폰이 없어요
          </span>
        </div>
      )}
    </section>
  )
}
