import { BookPageField, OcrCard, ReStoreOpton } from '@/components/Order/form'
import { BookNameField } from '@/components/Order/form/BookNameField'
import type { Books, RestoreOption } from '@tookscan/types'
import { formatWon, MAX_BOOKS_COUNT } from '@tookscan/utils'
import type { FieldErrors } from 'react-hook-form'
import { MaxBookNotice } from '.'
import type { ApplyFormData } from '../../_types/apply'

interface Props {
  currentBook: Books
  totalBooks: number
  errors: FieldErrors<ApplyFormData>
  currentBookIndex: number
  handleChangeRecoveryOption: (value: RestoreOption) => void
  handleChangeOcr: (value: boolean) => void
  estimated_ocr_price?: number
}

export const OrderForm = ({
  currentBook,
  totalBooks,
  errors,
  currentBookIndex,
  handleChangeRecoveryOption,
  handleChangeOcr,
  estimated_ocr_price,
}: Props) => {
  const bookIndex = currentBookIndex

  return (
    <>
      <div className="flex flex-col lg:gap-2">
        <BookNameField
          name={`books.${bookIndex}.name`}
          errors={errors?.books?.[bookIndex]?.name}
          errorMessage={errors?.books?.[bookIndex]?.name?.message}
          length={currentBook?.name?.length}
          key={bookIndex}
        />
      </div>
      <div className="flex flex-col lg:gap-2">
        <BookPageField
          name={`books.${bookIndex}.pages`}
          errors={errors?.books?.[bookIndex]?.pages}
          errorMessage={errors?.books?.[bookIndex]?.pages?.message}
          suffix={`${formatWon(Number(currentBook?.pages) >= 10000 ? 10000 : Number(currentBook?.pages) || 0, false)}/10,000`}
          key={bookIndex}
        />
      </div>
      <div className="">
        <div className="flex flex-col gap-2">
          <ReStoreOpton
            value={currentBook?.restoreOption}
            onChange={handleChangeRecoveryOption}
            pages={currentBook?.pages}
          />
        </div>
        {totalBooks === MAX_BOOKS_COUNT && <MaxBookNotice />}
      </div>
      <div className="mb-8">
        <OcrCard
          isOcrEnabled={currentBook?.is_ocr_enabled}
          setIsOcrEnabled={handleChangeOcr}
          price={estimated_ocr_price}
        />
      </div>
    </>
  )
}
