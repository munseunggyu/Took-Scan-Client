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
      <h2 className="text-text-normal btn1 mb-4">할인 쿠폰</h2>
      {order.coupon_name ? (
        <div className="flex items-center justify-center gap-1 rounded bg-[rgba(255,94,71,0.10)] px-3 py-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="19"
            height="18"
            fill="none"
            viewBox="0 0 19 18"
          >
            <path
              fill="#FFC4BB"
              d="M9.55 14.566 3.688 8.702V9.9c0 .317.126.623.354.844l4.665 4.666a1.2 1.2 0 0 0 1.695 0l3.72-3.72a1.2 1.2 0 0 0 0-1.694z"
            ></path>
            <path
              fill="#FF5E47"
              d="M8.706 12.414a1.2 1.2 0 0 0 1.695 0l3.72-3.719a1.2 1.2 0 0 0 0-1.695L9.455 2.335a1.22 1.22 0 0 0-.85-.348h-3.72c-.658 0-1.197.54-1.197 1.198v3.72c0 .317.125.622.353.844zm-2.473-8.63a.749.749 0 1 1 0 1.497.749.749 0 0 1 0-1.497"
            ></path>
          </svg>
          <span className="btn2 text-error">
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
        <div className="bg-black-100 flex items-center justify-center gap-1 rounded px-3 py-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="16"
            fill="none"
            viewBox="0 0 15 16"
          >
            <circle cx="4.237" cy="11.614" r="3.175" fill="#D3D7DA"></circle>
            <path
              fill="#838A94"
              d="M1.633 3.82a1.485 1.485 0 0 1 1.475-1.483l3.631-.023a1.49 1.49 0 0 1 1.059.433l4.961 4.948a1.485 1.485 0 0 1 .002 2.101l-3.675 3.676a1.49 1.49 0 0 1-1.448.38A4.084 4.084 0 0 0 1.85 8.278a1.5 1.5 0 0 1-.221-.783zm2.975 2.203a.742.742 0 1 0 0-1.485.742.742 0 0 0 0 1.485"
            ></path>
            <g fill="#838A94" opacity="0.5">
              <path d="M4.498 9.844a.371.371 0 0 0-.634.263v1.485a.371.371 0 0 0 .742 0v-1.485a.37.37 0 0 0-.108-.263M3.907 13.405a.464.464 0 1 0 .656-.656.464.464 0 0 0-.656.656"></path>
            </g>
          </svg>
          <span className="btn2 text-text-alternative">
            적용한 쿠폰이 없어요
          </span>
        </div>
      )}
    </section>
  )
}
