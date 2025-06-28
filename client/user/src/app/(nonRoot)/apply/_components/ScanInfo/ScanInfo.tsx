'use client'

import { useToast } from '@tookscan/hooks'

import { BottomActionBar, Button } from '@tookscan/components'
import type { Books, RestoreOption } from '@tookscan/types'
import {
  calculatePrice,
  formatWon,
  validateKR_EN_NUM_SPACE,
  validateNumber,
} from '@tookscan/utils'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { OrderForm } from '.'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'

export const ScanInfo = ({ goToNextStep }: { goToNextStep: () => void }) => {
  const { context, addBook, editBook } = useApplyFunnelStore()
  const params = useSearchParams()
  const router = useRouter()
  const editMode = params.get('editMode')
  const [currentBook, setCurrentBook] = useState<Books>({
    name: '',
    pages: undefined,
    restoreOption: undefined,
    isChecked: true,
    is_ocr_enabled: false,
  })

  const [bookNameError, setBookNameError] = useState('')
  const [bookPagesError, setBookPagesError] = useState(false)
  const { showToast } = useToast()

  const isShowPrice =
    currentBook.name.length > 1 && currentBook.pages && currentBook.pages > 0

  const isAddBookValid =
    !bookNameError && isShowPrice && !!currentBook.restoreOption

  const hasBooks = context.books?.length > 0

  const hasSingleConsonantOrVowel = (text: string) => {
    const consonantOnly = /[ㄱ-ㅎ]/

    const vowelOnly = /[ㅏ-ㅣ]/

    return consonantOnly.test(text) || vowelOnly.test(text)
  }

  const handleChange = (
    key: keyof Books,
    value: string | number | undefined | boolean
  ) => {
    if (
      key === 'name' &&
      typeof value === 'string' &&
      validateKR_EN_NUM_SPACE(value) &&
      value.length <= 20
    ) {
      if (/\s{2,}/.test(value)) {
        return
      }

      const isLengthOne = value.length === 1
      const isSingleConsonantOrVowel = hasSingleConsonantOrVowel(value)

      if (isLengthOne || isSingleConsonantOrVowel) {
        if (isSingleConsonantOrVowel) {
          setBookNameError('글자를 정확히 입력해주세요.')
        } else {
          setBookNameError('1글자 이상 입력해야 해요.')
        }
      } else {
        setBookNameError('')
      }

      setCurrentBook((prev) => ({ ...prev, [key]: value }))
      return
    }

    if (key === 'pages' && typeof value === 'string' && validateNumber(value)) {
      // 6자리 초과 입력 불가능
      const pageValue = value.replace(/[^\d]/g, '')
      if (pageValue.length > 5) {
        return
      }
      if (Number(pageValue) > 10000) {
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
    if (key === 'is_ocr_enabled') {
      setCurrentBook((prev) => ({
        ...prev,
        [key]: value as unknown as boolean,
      }))
      return
    }
  }

  const handleReset = () => {
    setCurrentBook({
      name: '',
      pages: undefined,
      restoreOption: undefined,
      isChecked: true,
      is_ocr_enabled: false,
    })
  }

  const handleCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()

    // editMode가 있으면 수정, 아니면 추가
    if (editMode) {
      editBook(editMode, { ...currentBook })
      showToast(`${currentBook.name} 책을 수정했어요`)
      if (context.books.length === 1) {
        goToNextStep()
      }
    } else {
      addBook({ ...currentBook })
      showToast(`${currentBook.name} 책을 담았어요`)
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
    <form className="mb-[48px] flex w-full flex-col py-6">
      <OrderForm
        currentBook={currentBook}
        handleChange={(key, value) => handleChange(key as keyof Books, value)}
        bookNameError={bookNameError}
        bookPagesError={bookPagesError}
        totalBooks={context.books.length}
      />
      <BottomActionBar>
        {/* EditMode이면서 책이 하나만 있는경우  */}
        <div className="flex gap-2 px-6 py-5">
          {context.books.length < 20 && (
            <Button
              size="md"
              type="button"
              variant={
                !hasBooks || (editMode && context.books.length === 1)
                  ? 'primary'
                  : 'secondary'
              }
              onClick={handleCart}
              className="h2 w-full font-semibold"
              disabled={!isAddBookValid}
            >
              {!isShowPrice && hasBooks
                ? '더 '
                : // 추후 estimate로 사용 예정
                  `${formatWon(
                    calculatePrice({
                      pages: currentBook.pages,
                      recoveryOption: currentBook.restoreOption,
                    }) +
                      (currentBook.is_ocr_enabled ? currentBook.pages * 5 : 0)
                  )} `}
              담기
            </Button>
          )}
          {(editMode ? context.books.length > 1 : hasBooks) && (
            <Button
              size="md"
              variant="primary"
              className="h2 w-full"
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
