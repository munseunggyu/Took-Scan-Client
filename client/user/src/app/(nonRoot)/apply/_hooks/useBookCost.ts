import type { Books } from '@/types/book'
import { useMemo } from 'react'
import { hasNonDropBooks } from '../_utils/calculateBookPrice'

interface CouponInfo {
  id: number
  name: string
  description: string
  type: 'PERCENTAGE' | 'AMOUNT' | 'DELIVERY_PRICE_FREE'
  discount_price: number
  discount_percent: number
  expiration_date: string // ISO 8601 format
}

interface UseBookCostParams {
  books: Books[]
  couponInfo?: CouponInfo | null
}

interface CalculateTotalPriceProps {
  books: Books[]
}

const PRICE_PER_PAGE = 10
const BASE_PRICE = 1000

export const calculateTotalPrice = ({ books }: CalculateTotalPriceProps) => {
  const shippingCost = hasNonDropBooks(books)
    ? process.env.NEXT_PUBLIC_TUK_PROMOTION
      ? 0
      : 3000
    : 0

  const totalBookCost = books.reduce((total, book) => {
    const pageCost = (book.pages || 0) * PRICE_PER_PAGE
    const restoreCost = book.restoreOption === 'SPRING' ? 4000 : 0

    return total + pageCost + restoreCost + BASE_PRICE
  }, 0)

  return totalBookCost + shippingCost
}

export const useBookCost = ({ books, couponInfo }: UseBookCostParams) => {
  const totalCost = useMemo(() => {
    // 현재 couponInfo 로직은 미적용, 추후 확장 예정
    return calculateTotalPrice({ books })
  }, [books])

  const discountCost = useMemo(() => {
    if (!couponInfo) return 0
    if (
      couponInfo.type === 'PERCENTAGE' &&
      process.env.NEXT_PUBLIC_TUK_PROMOTION
    )
      return 3000 + totalCost * (couponInfo.discount_percent / 100)
    if (couponInfo.type === 'PERCENTAGE') {
      return totalCost * (couponInfo.discount_percent / 100)
    }
    if (couponInfo.type === 'AMOUNT') {
      return couponInfo.discount_price
    }
    if (couponInfo.type === 'DELIVERY_PRICE_FREE') return 3000
    return 0
  }, [totalCost, couponInfo])

  const finalCost = useMemo(() => {
    if (!couponInfo) return totalCost
    if (couponInfo.type === 'PERCENTAGE') {
      return totalCost - totalCost * (couponInfo.discount_percent / 100)
    }
    if (couponInfo.type === 'AMOUNT') {
      return Math.max(totalCost - couponInfo.discount_price, 0)
    }
    return totalCost
  }, [totalCost, couponInfo])

  return { totalCost, discountCost, finalCost }
}
