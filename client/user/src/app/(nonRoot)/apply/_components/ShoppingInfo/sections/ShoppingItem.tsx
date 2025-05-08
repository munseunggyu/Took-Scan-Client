import type { Books } from '@/types'
import { CheckButton, Divider, Icon } from '@tookscan/components'
import { useIsMobile } from '@tookscan/hooks'
import { formatWon } from '@tookscan/utils'
import { usePathname, useRouter } from 'next/navigation'
import {
  calculatePrice,
  oneBookPrice,
} from '../../../_utils/calculateBookPrice'
interface Props {
  book: Books
  toggleBookChecked: (id: string) => void
}

const ShoppingItem = ({ book, toggleBookChecked }: Props) => {
  const router = useRouter()
  const { isLargeScreen } = useIsMobile()
  const buttonSize = isLargeScreen ? 'lg' : 'sm'
  const pathName = usePathname()

  const moveToEdit = () => {
    router.push(`${pathName}?step=Step1&editMode=${book.id}`)
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <CheckButton
          size={buttonSize}
          isChecked={book.isChecked}
          onClick={() => toggleBookChecked(book.id ?? '')}
        />
        <p>{book.name}</p>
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
      <div className="text-text-alternative caption1 flex">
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
      <div className="btn1 text-end">{formatWon(calculatePrice(book))}</div>
    </div>
  )
}

export default ShoppingItem
