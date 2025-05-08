'use client'

import { Restore, Section } from '@/app/(nonRoot)/apply/_components'
import type { Books, RestoreOption } from '@/types/book'
import {
  BottomActionBar,
  Button,
  InputField,
  TitleLabel,
} from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import {
  formatWon,
  validateKR_EN_NUM_SPACE,
  validateNumber,
} from '@tookscan/utils'
import clsx from 'clsx'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'
import { calculatePrice } from '../../_utils/calculateBookPrice'

const restoreOptions = [
  { type: 'DISCARD', title: '받지 않음', price: 0 },
  { type: 'RAW', title: '낱장으로 받음', price: 0 },
  { type: 'SPRING', title: '스프링 제본', price: 4000 },
]

const ScanInfo = ({ goToNextStep }: { goToNextStep: () => void }) => {
  const { context, addBook, editBook } = useApplyFunnelStore()
  const params = useSearchParams()
  const router = useRouter()
  const editMode = params.get('editMode')
  const [currentBook, setCurrentBook] = useState<Books>({
    name: '',
    pages: undefined,
    restoreOption: undefined,
    isChecked: true,
  })
  const { showToast } = useToast()
  const [bookNameError, setBookNameError] = useState(false)
  const [bookPagesError, setBookPagesError] = useState(false)

  const isShowPrice =
    currentBook.name.length > 1 && currentBook.pages && currentBook.pages > 0

  const isAddBookValid = isShowPrice && !!currentBook.restoreOption

  const hasBooks = context.books?.length > 0

  const handleChange = (
    key: keyof Books,
    value: string | number | undefined
  ) => {
    if (
      key === 'name' &&
      typeof value === 'string' &&
      validateKR_EN_NUM_SPACE(value) &&
      value.length <= 20
    ) {
      if (value.length === 1) {
        setBookNameError(true)
      } else {
        setBookNameError(false)
      }
      setCurrentBook((prev) => ({ ...prev, [key]: value }))
      return
    }

    if (key === 'pages' && typeof value === 'string' && validateNumber(value)) {
      // 6자리 초과 입력 불가능
      if (value.length > 6) {
        return
      }
      if (Number(value) > 10000) {
        setBookPagesError(true)
      } else {
        setBookPagesError(false)
      }

      setCurrentBook((prev) => ({ ...prev, [key]: Number(value) }))
      return
    }

    if (key === 'restoreOption' && typeof value === 'string') {
      setCurrentBook((prev) => ({ ...prev, [key]: value as RestoreOption }))
      return
    }
  }

  const handleReset = () => {
    setCurrentBook({
      name: '',
      pages: undefined,
      restoreOption: undefined,
      isChecked: true,
    })
  }

  const handleCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()

    // editMode가 있으면 수정, 아니면 추가
    if (editMode) {
      editBook(editMode, { ...currentBook })
      showToast(`${currentBook.name} 책을 수정했어요.`, 'success')
      if (context.books.length === 1) {
        goToNextStep()
      }
    } else {
      addBook({ ...currentBook })
      showToast(`${currentBook.name} 책을 담았어요.`, 'success')
    }

    handleReset()

    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
    }, 100)
  }

  useEffect(() => {
    if (editMode) {
      const book = context.books.find((book) => book.id === editMode)
      if (book) {
        setCurrentBook(book)
      } else {
        router.replace('/apply?Step=Step1')
      }
    }
  }, [editMode])

  return (
    <form className="flex w-full flex-col gap-[14px] px-4 py-6">
      <Section>
        <TitleLabel
          size="lg"
          title="책 별명"
          description="PDF로 변환하려는 책 이름을 입력해주세요."
        />
        <InputField
          type="simple"
          value={currentBook.name}
          suffix={`${currentBook.name.length}/20`}
          onChange={(e) => handleChange('name', e.target.value.slice(0, 30))}
          placeholder="2글자 이상 입력, 특수문자 불가"
          className="body2 mt-1 max-w-full"
          suffixColor={
            currentBook.name.length === 20
              ? 'text-error'
              : currentBook.name.length > 0
                ? 'text-normal'
                : 'text-black-400'
          }
        />
        <p className="text-error caption1 px-1">
          {bookNameError
            ? '책 이름은 2글자 이상 입력, 특수문자 불가합니다.'
            : '\u00A0'}
        </p>
      </Section>
      <Section>
        <TitleLabel
          size="lg"
          title="페이지 수"
          description="신청하는 책의 총 페이지 수를 입력해주세요."
        />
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
          className="mt-1 max-w-full"
        />
        <p className="text-error caption1 px-1">
          {bookPagesError
            ? currentBook.pages === 0
              ? '1페이지 이상 주문할 수 있어요.'
              : '10,000페이지 이하만 주문할 수 있어요.'
            : '\u00A0'}
        </p>
      </Section>
      <Section>
        <TitleLabel
          size="lg"
          title="복원 옵션"
          description="PDF로 변환한 후 책은 어떻게 받을지 선택해주세요."
        />
        <div className={clsx('mt-2 flex gap-1')}>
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
        <p className="text-text-assistive caption1 mt-2.5">
          *스프링으로 묶어서 받을 경우, 스프링 제단 비용이 발생해요.
        </p>
      </Section>
      <BottomActionBar>
        {/* EditMode이면서 책이 하나만 있는경우  */}
        <div className="flex">
          {context.books.length < 20 && (
            <Button
              size="md"
              type="button"
              variant={
                isAddBookValid
                  ? !hasBooks || (editMode && context.books.length === 1)
                    ? 'primary'
                    : 'blue_shadow'
                  : 'disabled'
              }
              onClick={handleCart}
              className="h2 w-full rounded-none font-semibold"
              disabled={!isAddBookValid}
            >
              {!isShowPrice && hasBooks
                ? '더 '
                : `${formatWon(calculatePrice(currentBook))} `}
              담기
            </Button>
          )}
          {(editMode ? context.books.length > 1 : hasBooks) && (
            <Button
              size="md"
              variant="primary"
              className="h2 w-full rounded-none"
              onClick={goToNextStep}
            >
              주문 확인하기 ({context.books?.length})
            </Button>
          )}
        </div>
      </BottomActionBar>
    </form>
  )
}

export default ScanInfo
