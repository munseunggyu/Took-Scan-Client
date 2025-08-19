import type { CouponType } from '@/types'
import { formatWon } from '@tookscan/utils'

export const easyPayMapping = {
  toss_pay: { label: '토스페이', color: 'text-blue-500' },
  naver_pay: { label: '네이버페이', color: 'text-green-500' },
  samsung_pay: { label: '삼성페이', color: 'text-blue-800' },
  apple_pay: { label: '애플페이', color: 'text-blue-800' },
  l_pay: { label: 'L.PAY', color: 'text-sky-500' },
  kakao_pay: { label: '카카오페이', color: 'text-yellow-500' },
  pin_pay: { label: '핀페이', color: 'text-indigo-700' },
  payco: { label: '페이코', color: 'text-red-500' },
  ssg_pay: { label: 'SSG페이', color: 'text-pink-500' },
}

export const PaymentMapping = {
  CARD: '카드',
  VERTUAL_ACCOUNT: '가상계좌',
  EAEASY_PAYSY: '간편 결제',
  PHONE: '휴대폰 결제',
  ACCOUNT_TRANSFER: '계좌이체',
  GIFT_VOUCHER: '상품권',
}

export const steps = [
  {
    label: '신청완료',
    value: 'APPLY_COMPLETED',
    cta: '배송조회',
    ctaIcon: null,
  },
  {
    label: '결제대기',
    value: 'PAYMENT_WAITING',
    cta: '결제하기',
    ctaIcon: 'wallet2',
  },
  {
    label: '결제완료',
    value: 'PAYMENT_COMPLETED',
    cta: '스캔하기',
    ctaIcon: 'barcode-read',
  },
  {
    label: '스캔중',
    value: 'SCAN_IN_PROGRESS',
    cta: '스캔중',
    ctaIcon: 'waiting',
  },
  {
    label: '작업완료',
    value: 'ALL_COMPLETED',
    cta: '배송조회',
    ctaIcon: null,
  },
]

export const orderStatusSteps = [
  {
    label: '주문 완료',
    value: 'APPLY_COMPLETED',
  },
  {
    label: '결제 대기',
    value: 'PAYMENT_WAITING',
  },
  {
    label: '결제 완료',
    value: 'PAYMENT_COMPLETED',
  },
  {
    label: '스캔 완료',
    value: 'ALL_COMPLETED',
  },
  {
    label: '주문 취소',
    value: 'CANCEL',
  },
]

export const couponDiscountMessage = (
  couponType: CouponType,
  couponPrice: number,
  couponPercentage: number
) => {
  switch (couponType) {
    case 'DELIVERY_PRICE_FREE':
      return '쿠폰을 적용해서 배송비 할인 받았어요!'
    case 'PERCENTAGE':
      return `쿠폰을 적용해서 ${couponPercentage}% 할인 받았어요!`
    case 'AMOUNT':
      return `쿠폰을 적용해서 ${formatWon(couponPrice ?? 0)} 할인 받았어요!`
    case 'OCR_FREE':
      return '쿠폰을 적용해서 OCR 비용 할인 받았어요!'
    default:
      return ''
  }
}
