'use client'
import { OcrEventBadge } from '@/components/Event'
import type { OrderDocuments } from '@/types/order'
import { Checkbox, Divider, Icon } from '@tookscan/components'
import type { Books } from '@tookscan/types'
import { formatWon } from '@tookscan/utils'
import clsx from 'clsx'
import { useMemo, useState } from 'react'
import { ShoppingItem } from './ShoppingItem'

interface ShoppingCardProps {
  toggleBookChecked: (id: string) => void
  toggleAllBookChecked: () => void
  allBooks: Books[]
  checkedBooks: Books[]
  documentsPriceData: OrderDocuments[]
}

export const ShoppingCard = ({
  toggleBookChecked,
  toggleAllBookChecked,
  allBooks,
  checkedBooks,
  documentsPriceData,
}: ShoppingCardProps) => {
  const [page, setPage] = useState(1)

  const books = useMemo(() => {
    return allBooks.slice((page - 1) * 5, page * 5)
  }, [allBooks, page])

  const totalPrice = useMemo(() => {
    return documentsPriceData
      .filter((_, index) => {
        return allBooks[index].isChecked
      })
      .reduce(
        (acc, curr) =>
          acc +
          (curr?.document_price || 0) +
          (curr?.recovery_price || 0) +
          (curr?.ocr_price || 0),
        0
      )
  }, [documentsPriceData, allBooks])

  return (
    <div className="rounded-xl bg-white py-4">
      <p className="h3 px-0.5 pb-4">주문 내역</p>
      <Divider />
      <div className="flex flex-col pt-3">
        <div className="btn1 flex items-center gap-2">
          <Checkbox
            checked={allBooks.every((book) => book.isChecked)}
            onChange={toggleAllBookChecked}
          />
          전체 주문하기
        </div>
        <OcrEventBadge className="my-2" />
        <ul className="flex list-none flex-col gap-2 p-0">
          {books.map((book, index) => (
            <li
              key={book.id}
              className="border-black-200 rounded-md border bg-[#F2F7FF] p-3"
            >
              <ShoppingItem
                book={book}
                toggleBookChecked={toggleBookChecked}
                documentsPriceData={documentsPriceData[index]}
              />
            </li>
          ))}
        </ul>

        <p className="text-text-alternative caption1 mt-1">
          *책 1권이 1,000 페이지 이상일 경우 PDF는 나눠서 발송됩니다.
        </p>
        {allBooks.length > 5 && (
          <div className="mt-5 flex items-center justify-between">
            <div className="bg-black-50 text-black-500 body2 rounded-[100px] px-2 py-1">
              <span className="text-black">{page}</span> /{' '}
              {Math.ceil(allBooks.length / 5)}
            </div>
            <div className="flex items-center gap-2">
              <button
                className={clsx(
                  'border-black-200 text-text-alternative flex h-[25px] w-[25px] items-center justify-center rounded-md border',
                  page === 1 && 'text-black-300 bg-blue-disable'
                )}
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                <Icon id="arrow" className={'h-4 w-4 rotate-90'} />
              </button>
              <button
                className={clsx(
                  'border-black-200 text-text-alternative flex h-[25px] w-[25px] items-center justify-center rounded-md border',

                  page === Math.ceil(allBooks.length / 5) &&
                    'text-black-300 bg-blue-disable'
                )}
                disabled={page === Math.ceil(allBooks.length / 5)}
                onClick={() => setPage(page + 1)}
              >
                <Icon id="arrow" className={'h-4 w-4 rotate-[-90deg]'} />
              </button>
            </div>
          </div>
        )}
        <Divider className="my-3" />
        <div className="h2 ml-auto flex items-center gap-1.5">
          <span className="text-text-alternative body1">
            ({checkedBooks.length}권)
          </span>{' '}
          <span>
            <span className="mr-0.5">총</span>
            <strong className="text-blue-primary">
              {formatWon(totalPrice, false)}
            </strong>
            <span>원</span>
          </span>
        </div>
      </div>
    </div>
  )
}
