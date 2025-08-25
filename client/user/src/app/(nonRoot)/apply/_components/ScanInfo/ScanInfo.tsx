'use client'

import { useToast } from '@tookscan/hooks'

import { useDevice } from '@/components/common/DeviceProvider'
import { BottomActionBar, Button } from '@tookscan/components'
import { useScanPrice } from '@tookscan/hooks/useScanPrice'
import type { Books, RestoreOption } from '@tookscan/types'
import { formatWon, MAX_BOOKS_COUNT } from '@tookscan/utils'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useFieldArray, useFormContext } from 'react-hook-form'
import { OrderForm } from '.'
import type { ApplyFormData } from '../../_types/apply'
import { initialBook } from '../../_utils/initialBook'

export const ScanInfo = ({ goToNextStep }: { goToNextStep: () => void }) => {
  const { isMobile } = useDevice()
  const { debouncedEstimatePrice, priceData, setPriceData } = useScanPrice()
  const {
    control,
    watch,
    formState: { errors },
    setValue,
  } = useFormContext<ApplyFormData>()
  const { replace, update } = useFieldArray({
    control: control,
    name: 'books',
  })
  const totalBooks = watch('totalBooks')
  const [currentBookIndex, setCurrentBookIndex] = useState(totalBooks)
  const books = watch('books')
  const currentBook = watch(`books.${currentBookIndex}`)
  const handleChangeRecoveryOption = (value: RestoreOption) => {
    update(currentBookIndex, {
      ...currentBook,
      restoreOption: value,
    } as Books)
  }
  const handleChangeOcr = (value: boolean) => {
    update(currentBookIndex, {
      ...currentBook,
      is_ocr_enabled: value,
    } as Books)
  }

  const params = useSearchParams()
  const router = useRouter()
  const editMode = params.get('editMode')

  const { showToast } = useToast()

  const totalPrice = priceData ? priceData?.documents_price : 0

  const isShowPrice =
    currentBook?.name?.length > 1 &&
    currentBook?.pages &&
    currentBook?.pages > 0

  const isAddBookValid =
    !errors.books?.[currentBookIndex] &&
    isShowPrice &&
    !!currentBook.restoreOption

  const hasBooks = totalBooks > 0

  const handleCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()

    if (editMode) {
      update(currentBookIndex, {
        ...currentBook,
      } as Books)
      const newBooks = [...books]
      replace(newBooks)

      setCurrentBookIndex(books.length - 1)
      showToast(`${currentBook.name} 책을 수정했어요`)
      setPriceData(null)
      if (totalBooks === 1) {
        goToNextStep()
      }
    } else {
      const newBooks = [...books, { ...initialBook }]
      replace(newBooks)
      setCurrentBookIndex((prev) => prev + 1)
      setValue('totalBooks', totalBooks + 1)
      showToast(`${currentBook.name} 책을 담았어요`)
      setPriceData(null)
    }

    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
    }, 100)
  }

  useEffect(() => {
    if (editMode) {
      const index = books.findIndex((book) => book.id === editMode)
      if (index !== -1) {
        setCurrentBookIndex(index)
      } else {
        router.replace('/apply?Step=Step1')
      }
    }
  }, [editMode])

  useEffect(() => {
    if (
      !currentBook?.name ||
      !currentBook?.pages ||
      !currentBook?.restoreOption ||
      !isAddBookValid
    ) {
      return
    }
    debouncedEstimatePrice({
      name: currentBook.name,
      pages: currentBook?.pages,
      restoreOption: currentBook?.restoreOption as RestoreOption,
      is_ocr_enabled: currentBook?.is_ocr_enabled,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    currentBook?.name,
    currentBook?.pages,
    currentBook?.restoreOption,
    currentBook?.is_ocr_enabled,
  ])

  return (
    <form className="mb-[48px] flex w-full flex-col py-6 lg:mb-0 lg:pb-0">
      <OrderForm
        currentBook={currentBook}
        totalBooks={totalBooks}
        errors={errors}
        currentBookIndex={currentBookIndex}
        handleChangeOcr={handleChangeOcr}
        handleChangeRecoveryOption={handleChangeRecoveryOption}
        estimated_ocr_price={priceData?.estimated_ocr_price}
      />

      {isMobile ? (
        <BottomActionBar>
          <BottomActionButton
            totalBooks={totalBooks}
            hasBooks={hasBooks}
            editMode={editMode}
            handleCart={handleCart}
            isAddBookValid={isAddBookValid}
            isShowPrice={isShowPrice}
            totalPrice={totalPrice}
            goToNextStep={goToNextStep}
          />
        </BottomActionBar>
      ) : (
        <div>
          <BottomActionButton
            totalBooks={totalBooks}
            hasBooks={hasBooks}
            editMode={editMode}
            handleCart={handleCart}
            isAddBookValid={isAddBookValid}
            isShowPrice={isShowPrice}
            totalPrice={totalPrice}
            goToNextStep={goToNextStep}
          />
        </div>
      )}
    </form>
  )
}

const BottomActionButton = ({
  totalBooks,
  hasBooks,
  editMode,
  handleCart,
  isAddBookValid,
  isShowPrice,
  totalPrice,
  goToNextStep,
}: {
  totalBooks: number
  hasBooks: boolean
  editMode: string | null
  handleCart: (e: React.MouseEvent<HTMLButtonElement>) => void
  isAddBookValid: boolean
  isShowPrice: boolean
  totalPrice: number
  goToNextStep: () => void
}) => {
  return (
    <div className="flex justify-center gap-2 px-6 py-5 lg:px-0 lg:pb-0">
      {totalBooks < MAX_BOOKS_COUNT && (
        <Button
          size="md"
          type="button"
          variant={
            !hasBooks || (editMode && totalBooks === 1)
              ? 'primary'
              : 'secondary'
          }
          onClick={handleCart}
          className="h2 w-full font-semibold lg:max-w-[200px]"
          disabled={!isAddBookValid}
        >
          {!isShowPrice && hasBooks
            ? '장바구니 '
            : `${formatWon(totalPrice ?? 0)} `}
          담기
        </Button>
      )}
      {(editMode ? totalBooks > 1 : hasBooks) && (
        <Button
          size="md"
          variant="primary"
          className="h2 w-full lg:max-w-[200px]"
          onClick={goToNextStep}
          type="button"
        >
          주문 확인하기 ({totalBooks})
        </Button>
      )}
    </div>
  )
}
