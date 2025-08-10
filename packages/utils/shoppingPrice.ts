import type { Books } from '../types'

export const hasNonDropBooks = (books: Books[]) => {
  return !books.every((book) => book.restoreOption === 'DISCARD')
}
