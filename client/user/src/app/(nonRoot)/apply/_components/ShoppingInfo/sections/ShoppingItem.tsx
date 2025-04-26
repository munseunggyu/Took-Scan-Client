import type { Books } from '@/types'
import { CheckButton, Divider } from '@tookscan/components'
import { useIsMobile } from '@tookscan/hooks'
import { formatWon } from '@tookscan/utils'
import {
  calculatePrice,
  oneBookPrice,
} from '../../../_utils/calculateBookPrice'
interface Props {
  book: Books
  toggleBookChecked: (id: string) => void
}

const ShoppingItem = ({ book, toggleBookChecked }: Props) => {
  const { isLargeScreen } = useIsMobile()
  const buttonSize = isLargeScreen ? 'lg' : 'sm'
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <CheckButton
          size={buttonSize}
          isChecked={book.isChecked}
          onClick={() => toggleBookChecked(book.id ?? '')}
        />
        <p>{book.name}</p>
        <div className="ml-auto">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
          >
            <rect
              x="7.10156"
              y="11.4961"
              width="3.95175"
              height="9.48421"
              rx="0.790351"
              transform="rotate(-135 7.10156 11.4961)"
              fill="#ADB3BE"
            />
            <path
              d="M3.79678 12.2923C3.61264 12.3391 3.44544 12.1719 3.49228 11.9878L4.08684 9.65072C4.13473 9.46249 4.36936 9.39802 4.5067 9.53536L6.24922 11.2779C6.38656 11.4152 6.3221 11.6499 6.13386 11.6977L3.79678 12.2923Z"
              fill="#ADB3BE"
            />
          </svg>
        </div>
      </div>
      <Divider />
      <div className="flex text-text-alternative caption1">
        <p className="">
          {book.pages}페이지/(+{formatWon(oneBookPrice(book))}) /{' '}
          {{
            DISCARD: '받지않음 (+0원)',
            RAW: '낱장 (+0원)',
            SPRING: '스프링 (+4,000원)',
            '': '',
          }[book.restoreOption ?? ''] || ''}
        </p>
      </div>
      <div className="text-end btn1">{formatWon(calculatePrice(book))}</div>
    </div>
  )
}

export default ShoppingItem
