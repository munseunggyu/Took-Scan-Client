import type { Books, RestoreOption } from '@/types/book'
const PRICE_PER_PAGE = 10
const BASE_PRICE = 1000

interface CalculateTotalPriceProps {
  books: Books[]
}

export const hasNonDropBooks = (books: Books[]) => {
  return !books.every((book) => book.restoreOption === 'DISCARD')
}

export const oneBookPrice = (book: Books) => {
  const pageCost = (book.pages || 0) * PRICE_PER_PAGE

  return pageCost + BASE_PRICE
}

export const RestoreOptionPrice = (restoreOption: RestoreOption) => {
  return restoreOption === 'SPRING' ? 4000 : 0
}

export const calculatePrice = (book: Books) => {
  const pageCost = oneBookPrice(book)
  const restoreCost = RestoreOptionPrice(book.restoreOption!)

  return pageCost + restoreCost
}

export const calculateTotalPrice = ({ books }: CalculateTotalPriceProps) => {
  const totalBookCost = books.reduce((total, book) => {
    return total + (book.isChecked ? calculatePrice(book) : 0)
  }, 0)

  return totalBookCost
}
