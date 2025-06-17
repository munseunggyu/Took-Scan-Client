import type { Books, RestoreOption } from '../types'
import type { Coupon } from '../types/order'

export const PRICE_PER_PAGE = 10
export const PRICE_PER_ONEDAY_SCAN = 5
const BASE_PRICE = 1000
export const DELIVERY_PRICE = 3000
export const PRICE_PRE_OCR_PRICE = 5

interface CalculateTotalPriceProps {
  books: Books[]
}

export const hasNonDropBooks = (books: Books[]) => {
  return !books.every((book) => book.restoreOption === 'DISCARD')
}

// 책 하나 가격, 재단비 제외
export const oneBookPrice = (book: Books) => {
  const pageCost = (book.pages || 0) * PRICE_PER_PAGE

  return pageCost
}

// 복구 스피링일 때 가격
export const RestoreOptionPrice = (restoreOption: RestoreOption) => {
  return restoreOption === 'SPRING' ? 4000 : 0
}

// 책 하나 가격 + 복구 가격, 재단비 제외
export const calculatePrice = (book: Books) => {
  const pageCost = oneBookPrice(book)
  const restoreCost = RestoreOptionPrice(book.restoreOption!)

  return pageCost + restoreCost
}

// 책 전체 가격, 재단비 제외
export const calculateTotalPrice = ({ books }: CalculateTotalPriceProps) => {
  const totalBookCost = books.reduce((total, book) => {
    return total + (book.isChecked ? calculatePrice(book) : 0)
  }, 0)

  return totalBookCost
}

// 원데이 스캔 가격
export const onedayScanPrice = (books: Books[]) => {
  const totalOnedayScanPrice = books.reduce((total, book) => {
    return (
      total + (book.isChecked ? (book.pages ?? 0) * PRICE_PER_ONEDAY_SCAN : 0)
    )
  }, 0)

  return totalOnedayScanPrice
}

// 전체 재단비
export const foundationFee = (books: Books[]) => {
  return books.reduce((total, book) => {
    return total + (book.isChecked ? BASE_PRICE : 0)
  }, 0)
}

export const deliveryCost = (books: Books[]) => {
  return hasNonDropBooks(books) ? DELIVERY_PRICE : 0
}

// 쿠폰 할인 가격 - 배송비는 항상제외
export const discountCost = (books: Books[], couponInfo?: Coupon) => {
  if (!couponInfo) return 0

  const foundationCost = foundationFee(books)
  const totalCost = calculateTotalPrice({ books }) + foundationCost
  if (couponInfo.type === 'PERCENTAGE') {
    return totalCost - totalCost * (couponInfo.discount_percent / 100)
  }
  if (couponInfo.type === 'AMOUNT') {
    return Math.max(totalCost - couponInfo.discount_price, 0)
  }
  if (couponInfo.type === 'DELIVERY_PRICE_FREE') {
    return deliveryCost(books) > 0 ? DELIVERY_PRICE : 0
  }
  return 0
}

export const finalCost = (
  books: Books[],
  couponInfo?: Coupon,
  isOnedayScan: boolean = false
) => {
  const total = calculateTotalPrice({ books })
  const onedayScan = isOnedayScan ? onedayScanPrice(books) : 0
  const delivery = deliveryCost(books)
  const foundation = foundationFee(books)
  const discount = discountCost(books, couponInfo)
  return total + onedayScan + delivery + foundation - discount
}
