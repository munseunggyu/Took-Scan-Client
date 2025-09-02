'use client'

import type { EstimateOrderDocumentPrice } from '@tookscan/api/order'
import { Checkbox, Divider, Icon } from '@tookscan/components'
import type { Books } from '@tookscan/types'
import { formatWon, restoreOptions } from '@tookscan/utils'
import { usePathname, useRouter } from 'next/navigation'

interface Props {
  book: Books
  toggleBookChecked: (id: string) => void
  documentsPriceData: EstimateOrderDocumentPrice
  onRemoveBook: (id: string) => void
}

export const ShoppingItem = ({
  book,
  toggleBookChecked,
  documentsPriceData,
  onRemoveBook,
}: Props) => {
  const router = useRouter()
  const pathName = usePathname()

  const moveToEdit = () => {
    router.push(`${pathName}?step=Step1&editMode=${book.id}`)
  }

  const recoveryPrice = documentsPriceData?.recovery_price || 0

  const pagePrice = documentsPriceData?.page_price || 0

  const ocrPrice = documentsPriceData?.ocr_price || 0

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1">
        <Checkbox
          checked={book.isChecked}
          onChange={() => toggleBookChecked(book.id ?? '')}
        />
        <p className="btn1">{book.name}</p>
        <button onClick={moveToEdit} className="ml-auto">
          <Icon
            className="text-text-alternative"
            width={16}
            height={16}
            id="icongraphy"
          />
        </button>
        <button
          type="button"
          onClick={() => onRemoveBook(book.id ?? '')}
          aria-label="삭제"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="none"
            viewBox="0 0 16 16"
          >
            <path
              fill="#838A94"
              d="M11.574 3.574a.6.6 0 0 1 .849.849L8.847 7.998l3.576 3.576.041.046a.6.6 0 0 1-.844.844l-.046-.041-3.576-3.576-3.575 3.576a.6.6 0 1 1-.849-.849L7.15 7.998 3.574 4.423l-.041-.046a.6.6 0 0 1 .844-.844l.046.041L7.998 7.15z"
            ></path>
          </svg>
        </button>
      </div>
      <Divider />
      <ul className="text-text-alternative body2 list-none p-0 [&>li]:flex [&>li]:justify-between">
        <li>
          <span>페이지수: {formatWon(book.pages || 0, false)}P</span>
          <span>+{formatWon(pagePrice)}</span>
        </li>
        <li>
          <span>
            복원 옵션:{' '}
            {
              restoreOptions().find(
                (option) => option.type === book.restoreOption
              )?.label
            }
          </span>
          <span>+{formatWon(recoveryPrice)}</span>
        </li>
        <li>
          <span>OCR 글자인식: {book.is_ocr_enabled ? '사용' : '미사용'}</span>
          <span>+{formatWon(ocrPrice)}</span>
        </li>
      </ul>
      <div className="btn1 text-end">
        {formatWon(pagePrice + recoveryPrice + ocrPrice)}
      </div>
    </div>
  )
}
