'use client'

import { BottomActionBar, Button, OrderForm } from '@tookscan/components'

import type { Books, RestoreOption } from '@tookscan/types'
import {
  calculatePrice,
  formatWon,
  validateKR_EN_NUM_SPACE,
  validateNumber,
} from '@tookscan/utils'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'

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

  const [bookNameError, setBookNameError] = useState(false)
  const [bookPagesError, setBookPagesError] = useState(false)
  const [toastOpen, setToastOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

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
      setToastMessage(`${currentBook.name} 책을 수정했어요`)
      setToastOpen(true)
      setTimeout(() => setToastOpen(false), 2000)
      if (context.books.length === 1) {
        goToNextStep()
      }
    } else {
      addBook({ ...currentBook })
      setToastMessage(`${currentBook.name} 책을 담았어요`)
      setToastOpen(true)
      setTimeout(() => setToastOpen(false), 2000)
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
    <>
      {toastOpen && (
        <div
          className="body2 fixed bottom-20 left-1/2 z-[9999] flex w-fit -translate-x-1/2 items-center justify-center rounded-3xl bg-black/60 px-8 py-2 text-white"
          style={{
            textAlign: 'center',
            whiteSpace: 'pre',
          }}
        >
          {toastMessage}
        </div>
      )}
      <form className="flex w-full flex-col gap-[14px] px-4 py-6">
        <OrderForm
          currentBook={currentBook}
          handleChange={(key, value) => handleChange(key as keyof Books, value)}
          bookNameError={bookNameError}
          bookPagesError={bookPagesError}
        />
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
    </>
  )
}

export default ScanInfo
