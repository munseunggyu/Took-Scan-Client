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
          <div key={index} className="bg-blue-secondary rounded-md p-3">
            <h4 className="border-black-100 btn1 text-text-normal border-b pb-3">
              {doc.name}
            </h4>

            <p className="caption1 text-text-alternative pt-3">
              {doc.page_count}페이지(+
              {doc.document_price.toLocaleString()}원) /{' '}
              {getRecoveryOptionText(doc.recovery_option)}(+
              {doc.recovery_price.toLocaleString()}원)
            </p>
            <div className="flex justify-end">
              <span className="btn1 text-text-normal">
                {(doc.document_price + doc.recovery_price).toLocaleString()}원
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
