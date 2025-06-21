'use client'

import type { OrderDocuments } from '@/types/order'
import { Checkbox, Divider, Icon } from '@tookscan/components'
import type { Books } from '@tookscan/types'
import { formatWon, restoreOptions } from '@tookscan/utils'
import { usePathname, useRouter } from 'next/navigation'

interface Props {
  book: Books
  toggleBookChecked: (id: string) => void
  documentsPriceData: OrderDocuments
}

export const ShoppingItem = ({
  book,
  toggleBookChecked,
  documentsPriceData,
}: Props) => {
  const router = useRouter()
  const pathName = usePathname()

  const moveToEdit = () => {
    router.push(`${pathName}?step=Step1&editMode=${book.id}`)
  }

  const recoveryPrice = documentsPriceData?.recovery_price || 0

  const documentPrice = documentsPriceData?.document_price || 0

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
      </div>
      <Divider />
      <ul className="text-text-alternative body2 list-none p-0 [&>li]:flex [&>li]:justify-between">
        <li>
          <span>페이지수: {formatWon(book.pages || 0, false)}P</span>
          <span>+{formatWon(documentPrice)}</span>
        </li>
        <li>
          <span>
            복원 옵션: {restoreOptions.get(book.restoreOption ?? '')?.label}
          </span>
          <span>+{formatWon(recoveryPrice)}</span>
        </li>
        <li>
          <span>OCR 글자인식: {book.is_ocr_enabled ? '사용' : '미사용'}</span>
          <span>+{formatWon(ocrPrice)}</span>
        </li>
      </ul>
      <div className="btn1 text-end">
        {formatWon(documentPrice + recoveryPrice + ocrPrice)}
      </div>
    </div>
  )
}
