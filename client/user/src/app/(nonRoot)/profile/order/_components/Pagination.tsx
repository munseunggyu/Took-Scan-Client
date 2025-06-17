'use client'

import type { OrderDocuments, RecoveryOption } from '@/types'
import { RESTORE_OPTIONS } from '@tookscan/utils'
import { usePagination } from '../_hooks/usePagination'
import OrderItemPagination from './OrderItemPagination'

const getRecoveryOptionText = (option: RecoveryOption) => {
  const restoreOption = RESTORE_OPTIONS.find((opt) => opt.type === option)
  return restoreOption ? restoreOption.label : '알 수 없음'
}

interface SimpleOrderItemsPaginationProps {
  documents: OrderDocuments[]
}

export function Pagination({ documents }: SimpleOrderItemsPaginationProps) {
  const { currentPage, totalPages, currentItems, goToPrevPage, goToNextPage } =
    usePagination(documents)

  return (
    <div className="mb-2">
      {/* 문서 카드 목록 */}
      <div className="grid grid-cols-1 gap-4">
        {currentItems.map((doc, index) => (
          <div
            key={index}
            className="bodrer-black-200 rounded-md border bg-white p-3"
          >
            <h4 className="border-black-100 btn1 text-text-normal border-b pb-2">
              {doc.name}
            </h4>

            <div className="text-text-alternative body2 flex justify-between pt-2">
              <p>페이지 수: {doc.page_count}P</p>
              <p>+{doc.document_price.toLocaleString()}원</p>
            </div>
            <div className="text-text-alternative body2 my-[2px] flex justify-between">
              <p>복원 옵션: {getRecoveryOptionText(doc.recovery_option)}</p>
              <p>+{doc.recovery_price.toLocaleString()}원</p>
            </div>
            <div className="text-text-alternative body2 flex justify-between">
              <p>OCR 글자인식: {doc.is_ocr_enabled ? '사용' : '미사용'}</p>
              <p>+{doc.ocr_price.toLocaleString()}원</p>
            </div>
            <div className="mt-3 flex justify-end">
              <span className="h3 text-text-normal">
                {(
                  doc.document_price +
                  doc.recovery_price +
                  doc.ocr_price
                ).toLocaleString()}
                원
              </span>
            </div>
          </div>
        ))}
      </div>
      <p className="caption1 text-text-alternative mb-2 mt-1">
        *책 1권이 1,000 페이지 이상일 경우 PDF는 나눠서 발송됩니다.
      </p>

      <OrderItemPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPrev={goToPrevPage}
        onNext={goToNextPage}
      />
    </div>
  )
}
