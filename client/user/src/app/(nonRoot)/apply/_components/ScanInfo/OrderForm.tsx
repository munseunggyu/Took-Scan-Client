import { OcrEventBadge } from '@/components/Event'
import { BookPageField, ReStoreOpton } from '@/components/Order/form'
import { BookNameField } from '@/components/Order/form/BookNameField'
import { Checkbox } from '@tookscan/components'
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
}

export const OrderForm = ({
  currentBook,
  totalBooks,
  errors,
  currentBookIndex,
  handleChangeRecoveryOption,
  handleChangeOcr,
}: Props) => {
  const bookIndex = currentBookIndex

  return (
    <>
      <div className="flex flex-col gap-2">
        <BookNameField
          name={`books.${bookIndex}.name`}
          errors={errors?.books?.[bookIndex]?.name}
          errorMessage={errors?.books?.[bookIndex]?.name?.message}
          length={currentBook?.name?.length}
          key={bookIndex}
        />
      </div>
      <BookPageField
        name={`books.${bookIndex}.pages`}
        errors={errors?.books?.[bookIndex]?.pages}
        errorMessage={errors?.books?.[bookIndex]?.pages?.message}
        suffix={`${formatWon(Number(currentBook.pages) || 0, false)}/10,000`}
        key={bookIndex}
      />
      <div className="mb-8">
        <div className="flex flex-col gap-2">
          <ReStoreOpton
            value={currentBook.restoreOption}
            onChange={handleChangeRecoveryOption}
          />
        </div>
        {totalBooks === MAX_BOOKS_COUNT && <MaxBookNotice />}
      </div>
      <OcrEventBadge className="mb-2" />
      <div className="flex items-start gap-2">
        <div className="mt-1">
          <Checkbox
            checked={currentBook.is_ocr_enabled}
            onChange={() => {
              handleChangeOcr(!currentBook.is_ocr_enabled)
            }}
          />
        </div>
        <div>
          <strong className="btn1">OCR 사용 (글자 인식 기능)</strong>
          <br />
          <p className="caption1 text-text-alternative">
            페이지당 5원 추가 시 텍스트를 CTRL+F로 검색할 수 있어요
          </p>
        </div>
      </div>
    </>
  )
}
