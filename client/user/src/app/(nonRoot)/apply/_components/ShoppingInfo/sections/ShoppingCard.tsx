'use client'
import { CheckButton } from '@tookscan/components'
import { Divider } from '@tookscan/components/ui'
import { useIsMobile } from '@tookscan/hooks'
import { useApplyFunnelStore } from '../../../_stores/useApplyFunnelStore'
import { calculateTotalPrice } from '../../../_utils/calculateBookPrice'
import ShoppingItem from './ShoppingItem'

const ShoppingCard = () => {
  const { context, toggleBookChecked, toggleAllBookChecked } =
    useApplyFunnelStore()
  const { isLargeScreen } = useIsMobile()

  const buttonSize = isLargeScreen ? 'lg' : 'sm'
  return (
    <div className="rounded-xl bg-white p-4">
      <p className="mb-4 btn1">주문 내역</p>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 btn1">
          <CheckButton
            size={buttonSize}
            isChecked={context.books.every((book) => book.isChecked)}
            onClick={toggleAllBookChecked}
          />
          전체 선택
        </div>
        <Divider />
        <ul className="flex list-none flex-col gap-2 p-0">
          {context.books.map((book) => (
            <li key={book.id} className="rounded-md bg-blue-secondary p-3">
              <ShoppingItem book={book} toggleBookChecked={toggleBookChecked} />
            </li>
          ))}
        </ul>
        {/* context.books 중 pages가 1000페이지 이상인 경우 안녕하세요 텍스트 추가 */}
        {context.books.some((book) => book.pages && book.pages >= 1000) && (
          <p className="text-text-alternative caption1">
            *책 1권이 1,000 페이지 이상일 경우 PDF는 나눠서 발송됩니다.
          </p>
        )}
        <Divider />
        <div className="ml-auto flex items-center gap-1 btn1">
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
