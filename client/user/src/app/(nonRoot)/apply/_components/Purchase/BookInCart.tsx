import { calculatePrice } from '@/app/(nonRoot)/apply/_utils/calculateBookPrice'
import type { Books } from '@/types/book'
import { Icon, Tag } from '@tookscan/components'
import { formatWon } from '@tookscan/utils'
import clsx from 'clsx'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'

const BASE_PRICE = 1000

interface BookInCartProps extends Books {
  goToPrevStep: () => void
  goToNextStep: () => void
}

const BookInCart = ({
  goToPrevStep,
  goToNextStep,
  ...book
}: BookInCartProps) => {
  const { context, setStep } = useApplyFunnelStore()
  const { books } = context

  return (
    <div
      className={clsx(
        'flex w-full flex-col gap-2 rounded-xl bg-white p-4 align-top'
      )}
    >
      <div className="flex flex-col gap-3">
        <div className={clsx('flex flex-row justify-between text-sm')}>
          <h2 className="btn2 font-semibold">{book.name}</h2>
          <button
            className="flex py-0.5"
            onClick={() => {
              if (books.length === 1) {
                goToPrevStep()
                setStep({ books: [] })
              } else {
                goToNextStep()
                setStep({
                  ...context,
                  books: books.filter((prevBook) => prevBook.id !== book.id),
                })
              }
            }}
          >
            <Icon id="close" width={16} height={16} className="text-black" />
          </button>
        </div>

        <div
          className={clsx(
            'caption2 flex flex-row flex-wrap justify-start gap-1'
          )}
        >
          <Tag type="default" size="sm" variant="secondary">
            기본 재단비 (+{formatWon(BASE_PRICE)})
          </Tag>
          <Tag type="default" size="sm" variant="secondary">
            {book.pages?.toLocaleString()} 페이지 (+
            {formatWon(book.pages ? book.pages * 10 : 0)})
          </Tag>
          <Tag type="default" size="sm" variant="secondary">
            {{
              DISCARD: '버려줘요 (+0원)',
              RAW: '낱장 (+0원)',
              SPRING: '스프링 (+4,000원)',
              '': '',
            }[book.restoreOption ?? ''] || ''}
          </Tag>
        </div>
      </div>

      <h3 className="btn2 text-end font-semibold">
        {formatWon(calculatePrice(book))}
      </h3>
    </div>
  )
}

export default BookInCart
