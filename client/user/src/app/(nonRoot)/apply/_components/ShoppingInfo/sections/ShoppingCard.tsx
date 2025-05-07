'use client'
import { CheckButton } from '@tookscan/components'
import { Divider, Icon } from '@tookscan/components/ui'
import { useIsMobile } from '@tookscan/hooks'
import clsx from 'clsx'
import { useMemo, useState } from 'react'
import { useApplyFunnelStore } from '../../../_stores/useApplyFunnelStore'
import { calculateTotalPrice } from '../../../_utils/calculateBookPrice'
import ShoppingItem from './ShoppingItem'
const ShoppingCard = () => {
  const { context, toggleBookChecked, toggleAllBookChecked } =
    useApplyFunnelStore()
  const [page, setPage] = useState(1)

  const books = useMemo(() => {
    return context.books.slice((page - 1) * 5, page * 5)
  }, [context.books, page])
  const { isLargeScreen } = useIsMobile()

  const buttonSize = isLargeScreen ? 'lg' : 'sm'
  return (
    <div className="rounded-xl bg-white p-4">
      <p className="btn1 mb-4">주문 내역</p>
      <div className="flex flex-col gap-2">
        <div className="btn1 flex items-center gap-2">
          <CheckButton
            size={buttonSize}
            isChecked={context.books.every((book) => book.isChecked)}
            onClick={toggleAllBookChecked}
          />
          전체 선택
        </div>
        <Divider />
        <ul className="flex list-none flex-col gap-2 p-0">
          {books.map((book) => (
            <li key={book.id} className="bg-blue-secondary rounded-md p-3">
              <ShoppingItem book={book} toggleBookChecked={toggleBookChecked} />
            </li>
          ))}
        </ul>

        {context.books.some((book) => book.pages && book.pages >= 1000) && (
          <p className="text-text-alternative caption1">
            *책 1권이 1,000 페이지 이상일 경우 PDF는 나눠서 발송됩니다.
          </p>
        )}
        {context.books.length > 5 && (
          <div className="flex items-center justify-between">
            <div className="bg-black-50 text-black-500 body2 rounded-[100px] px-2 py-1">
              <span className="text-text-normal">{page}</span> /{' '}
              {Math.ceil(context.books.length / 5)}
            </div>
            <div className="flex items-center gap-2">
              <button
                className={clsx(
                  'border-black-100 rounded-full border p-2.5',
                  page === 1 && 'text-text-disable'
                )}
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                <Icon
                  id="arrow"
                  className={clsx(
                    'h-4 w-4 rotate-90',
                    page === Math.floor(context.books.length / 5) &&
                      'text-text-disable'
                  )}
                />
              </button>
              <button
                className={clsx(
                  'border-black-100 rounded-full border p-2.5',
                  page === Math.ceil(context.books.length / 5) &&
                    'text-text-disable'
                )}
                disabled={page === Math.ceil(context.books.length / 5)}
                onClick={() => setPage(page + 1)}
              >
                <Icon id="arrow" className={'h-4 w-4 rotate-[-90deg]'} />
              </button>
            </div>
          </div>
        )}
        <Divider />
        <div className="btn1 ml-auto flex items-center gap-1">
          <span className="text-text-alternative caption1">
            ({context.books.length}권)
          </span>{' '}
          <span>총</span>{' '}
          <span>
            <strong className="text-blue-primary">
              {calculateTotalPrice({ books: context.books }).toLocaleString(
                'ko-KR'
              )}
            </strong>
            <span>원</span>
          </span>
        </div>
      </div>
    </div>
  )
}

export default ShoppingCard
