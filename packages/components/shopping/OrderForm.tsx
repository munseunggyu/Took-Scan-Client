import type { Books } from '@tookscan/types'
import { formatWon } from '@tookscan/utils'
import clsx from 'clsx'
import { InputField, Restore, TitleLabel } from '..'
import MaxBookNotice from '../../../client/user/src/app/(nonRoot)/apply/_components/Step/MaxBookNotice'
import type { Books } from '../../types'
import { formatWon } from '../../utils'

interface Props {
  currentBook: Books
  handleChange: (key: keyof Books, value: string | number | undefined) => void
  bookNameError: boolean
  bookPagesError: boolean
  totalBooks: number
}

const restoreOptions = [
  { type: 'DISCARD', title: '받지 않음', price: 0 },
  { type: 'RAW', title: '낱장으로 받음', price: 0 },
  { type: 'SPRING', title: '스프링으로 묶어서 받음', price: 4000 },
]

// 자음이나 모음만 있는지 검사하는 정규식
const hasSingleConsonantOrVowel = (text: string) => {
  const consonantOnly = /[ㄱ-ㅎ]/

  const vowelOnly = /[ㅏ-ㅣ]/

  return consonantOnly.test(text) || vowelOnly.test(text)
}

export const OrderForm = ({
  currentBook,
  handleChange,
  bookNameError,
  bookPagesError,
  totalBooks,
}: Props) => {
  const hasInvalidChar = hasSingleConsonantOrVowel(currentBook.name)

  return (
    <>
      <div className="flex flex-col gap-2">
        <TitleLabel
          size="lg"
          title="책 이름"
          description="PDF로 변환하려는 책 이름을 입력해주세요."
        />
        <div>
          <InputField
            type="text"
            value={currentBook.name}
            suffix={`${currentBook.name.length}/20`}
            onChange={(e) => handleChange('name', e.target.value.slice(0, 30))}
            placeholder="2글자 이상 입력, 특수문자 불가"
            className="body2 max-w-full"
            suffixColor={
              currentBook.name.length === 20
                ? 'text-error'
                : currentBook.name.length > 0
                  ? 'text-normal'
                  : 'text-black-400'
            }
          />
          <p className="text-error caption1 px-1 pt-1">
            {bookNameError
              ? '책 이름은 2글자 이상 입력, 특수문자 불가합니다.'
              : hasInvalidChar
                ? '자음이나 모음만 입력할 수 없습니다.'
                : '\u00A0'}
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <TitleLabel
          size="lg"
          title="페이지 수"
          description="신청하는 책의 총 페이지 수를 입력해주세요."
        />
        <div>
          <InputField
            type="number"
            value={currentBook.pages || ''}
            suffix={`${formatWon(currentBook.pages || 0, false)}/10,000`}
            suffixColor={
              currentBook.pages && currentBook.pages >= 10000
                ? 'text-error'
                : currentBook.pages && currentBook.pages > 0
                  ? 'text-normal'
                  : 'text-black-400'
            }
            onChange={(e) => {
              handleChange('pages', e.target.value)
            }}
            placeholder="10,000페이지 까지 신청 가능"
            className="max-w-full"
          />
          <p className="text-error caption1 mt-1 px-1">
            {bookPagesError
              ? currentBook.pages === 0
                ? '1페이지 이상 주문할 수 있어요.'
                : '10,000페이지 이하만 주문할 수 있어요.'
              : '\u00A0'}
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <TitleLabel
          size="lg"
          title="복원 옵션"
          description="PDF로 변환한 후 책은 어떻게 받을지 선택해주세요."
        />
        <div className={clsx('flex gap-1')}>
          {restoreOptions.map(({ type, title, price }, index) => (
            <Restore
              key={index}
              type={type as 'RAW' | 'SPRING' | 'DISCARD'}
              title={title}
              price={price}
              isClicked={currentBook.restoreOption === type}
              onClick={() => handleChange('restoreOption', type)}
            />
          ))}
        </div>
        <p className="text-text-assistive caption1">
          *스프링으로 묶어서 받을 경우, 스프링 제단 비용이 발생해요.
        </p>
      </div>
      {totalBooks === 20 && <MaxBookNotice />}
    </>
  )
}
