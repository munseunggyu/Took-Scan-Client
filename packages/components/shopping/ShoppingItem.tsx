'use client'

import type { Books } from '@tookscan/types'
import { calculatePrice, formatWon, oneBookPrice } from '@tookscan/utils'
import { usePathname, useRouter } from 'next/navigation'
import { Checkbox, Divider, Icon } from '..'
import type { Books } from '../../types'
import {
  calculatePrice,
  formatWon,
  oneBookPrice,
  restoreOptions,
} from '../../utils'
interface Props {
  book: Books
  toggleBookChecked: (id: string) => void
}

export const ShoppingItem = ({ book, toggleBookChecked }: Props) => {
  const router = useRouter()
  const pathName = usePathname()

  const moveToEdit = () => {
    router.push(`${pathName}?step=Step1&editMode=${book.id}`)
  }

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
      <ul className="text-text-alternative body2 list-none p-0">
        <li className="flex justify-between">
          <span>페이지수: {formatWon(book.pages, false)}P</span>
          <span>+{formatWon(oneBookPrice(book))}</span>
        </li>
        <li className="flex justify-between">
          <span>
            복원 옵션: {restoreOptions.get(book.restoreOption ?? '')?.label}
          </span>
          <span>
            +
            {formatWon(
              restoreOptions.get(book.restoreOption ?? '')?.price ?? 0
            )}
          </span>
        </li>
      </ul>
      <div className="btn1 text-end">{formatWon(calculatePrice(book))}</div>
    </div>
  )
}
