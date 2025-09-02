'use client'

import { useEstimatedOrderPrice } from '@/api/order/queries'
import { useDevice } from '@/components/common/DeviceProvider'
import { OneDayCard } from '@/components/Order/form'
import type { Coupon } from '@/types'
import { BottomActionBar, Button, Divider } from '@tookscan/components'
import { formatWon } from '@tookscan/utils'
import { useRouter } from 'next/navigation'
import { useMemo } from 'react'
import { useFormContext } from 'react-hook-form'
import type { ApplyFormData } from '../../_types/apply'
import { initialBook } from '../../_utils/initialBook'
import { CouponSection, PricingSection, ShoppingCard } from './sections'

const ShoppingInfo = ({ goToNextStep }: { goToNextStep: () => void }) => {
  const { watch, setValue } = useFormContext<ApplyFormData>()
  const { isMobile } = useDevice()
  const onedayScan = watch('is_one_day_scan')
  const router = useRouter()
  const totalBooks = watch('totalBooks')
  const books = watch('books').slice(0, totalBooks)
  const coupon = watch('coupon')

  const handleToggleBookChecked = (id: string) => {
    setValue(
      'books',
      books.map((book) =>
        book.id === id ? { ...book, isChecked: !book.isChecked } : book
      )
    )
  }
  const handleToggleAllBookChecked = () => {
    setValue(
      'books',
      books.map((book) => ({ ...book, isChecked: !book.isChecked }))
    )
  }

  const handleChangeCoupon = (coupon: Coupon) => {
    setValue('coupon', coupon)
  }

  const handleRemoveBook = (id: string) => {
    setValue('books', [
      ...books.filter((book) => book.id !== id),
      {
        ...initialBook,
      },
    ])
    setValue('totalBooks', totalBooks - 1)

    if (books.length === 1) {
      router.replace(`/apply?step=Step1`)
    }
  }

  // 체크된 책만 사용
  const checkedBooks = books.filter((book) => book.isChecked)

  // API로 가격 계산
  const { data: response } = useEstimatedOrderPrice({
    documents: books.map((book) => ({
      name: book.name,
      page_count: book.pages || 0,
      recovery_option: book.restoreOption || 'DISCARD',
      is_ocr_enabled: book.is_ocr_enabled,
      is_checked: book.isChecked,
    })),
    coupon_id: coupon?.id,
    is_one_day_scan: onedayScan,
  })
  const documentsPriceData = useMemo(() => {
    if (!response?.data) return []
    return books.map((book) => {
      const document = response?.data?.documents.find((document) => {
        return (
          document.name === book.name &&
          Number(book.pages) === document.page_count &&
          !!book.is_ocr_enabled === document?.ocr_price > 0 &&
          book.restoreOption === document.recovery_option
        )
      })

      return {
        ...document,
        id: book.id,
        is_ocr_enabled: document?.ocr_price > 0,
      }
    })
  }, [response])

  const zeroPrice = {
    page_price: 0,
    cutting_price: 0,
    delivery_price: 0,
    one_day_scan_price: 0,
    payment_total: 0,
    ocr_price: 0,
    page_count: 0,
    recovery_price: 0,
  }

  const priceData =
    checkedBooks.length === 0 ? zeroPrice : (response?.data ?? zeroPrice)

  return (
    <div className="mb-[48px] lg:mb-0">
      <div className="">
        <ShoppingCard
          allBooks={books}
          toggleBookChecked={handleToggleBookChecked}
          toggleAllBookChecked={handleToggleAllBookChecked}
          documentsPriceData={documentsPriceData}
          onRemoveBook={handleRemoveBook}
        />
        <OneDayCard
          estimated_one_day_scan_price={
            response?.data?.estimated_one_day_scan_price || 0
          }
        />
      </div>
      <Divider size="md" className="mx-[-24px] mb-4 mt-8 lg:mx-[-40px]" />
      <div className="pt-2">
        <CouponSection
          handleChangeCoupon={handleChangeCoupon}
          coupon={coupon}
        />
      </div>
      <Divider size="md" className="mx-[-24px] mb-8 mt-4 lg:mx-[-40px]" />
      <div className="mb-8">
        <PricingSection
          onedayScan={onedayScan}
          totalPriceData={response?.data}
        />
      </div>
      {isMobile ? (
        <BottomActionBar>
          <div className="px-6 py-5">
            <Button
              size="md"
              variant="primary"
              className="w-full"
              type="button"
              onClick={goToNextStep}
              disabled={priceData?.payment_total === 0}
            >
              {formatWon(priceData?.payment_total)} 주문하기
            </Button>
          </div>
        </BottomActionBar>
      ) : (
        <div className="max-auto flex justify-center pt-5">
          <Button
            size="md"
            variant="primary"
            type="button"
            className="w-full lg:max-w-[200px]"
            onClick={goToNextStep}
            disabled={priceData?.payment_total === 0}
          >
            {formatWon(priceData?.payment_total)} 주문하기
          </Button>
        </div>
      )}
    </div>
  )
}

export default ShoppingInfo
