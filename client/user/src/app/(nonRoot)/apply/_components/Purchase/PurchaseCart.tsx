'use client'

import { hasNonDropBooks } from '@/app/(nonRoot)/apply/_utils/calculateBookPrice'
import type { Books } from '@/types/book'
import { formatWon } from '@tookscan/utils'
import clsx from 'clsx'
import BookInCart from './BookInCart'

interface PurchaseCartProps {
  books: Books[]
  isDropdownOpen: boolean
  goToPrevStep: () => void
  goToNextStep: () => void
}

export function PurchaseCart({
  books,
  isDropdownOpen,
  goToPrevStep,
  goToNextStep,
}: PurchaseCartProps) {
  return (
    <div
      className={clsx(
        'w-full rounded-xl bg-blue-secondary',
        'p-4 md:p-6 lg:p-8',
        'lg:block',
        isDropdownOpen ? 'block' : 'hidden'
      )}
    >
      {/* 책 목록 */}
      <div className="flex max-h-[20vh] w-full overflow-y-auto lg:max-h-full">
        <ul className="flex w-full list-none flex-col gap-2 p-0">
          {books.map((book) => (
            <li key={book.id}>
              <BookInCart
                goToPrevStep={goToPrevStep}
                goToNextStep={goToNextStep}
                {...book}
              />
            </li>
          ))}
        </ul>
      </div>

      {/* 배송비 */}
      <div className="flex items-center justify-between px-2 pt-4 btn2 lg:pt-6">
        <p>배송비</p>
        <p>
          {hasNonDropBooks(books) ? (
            formatWon(3000)
          ) : (
            <span className="text-blue-primary">
              <del className="text-black">{formatWon(3000)}</del> {formatWon(0)}
            </span>
          )}
        </p>
      </div>
    </div>
  )
}
