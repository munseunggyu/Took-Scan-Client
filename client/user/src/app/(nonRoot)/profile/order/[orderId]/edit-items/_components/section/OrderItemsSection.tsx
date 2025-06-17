/* eslint-disable max-lines */
'use client'

import type { OrderDocuments, RecoveryOption } from '@/types'
import { Button } from '@tookscan/components'
import { useBottomSheet, useToast } from '@tookscan/hooks'
import { memo } from 'react'
import { useFormContext } from 'react-hook-form'
import ConfirmBottomSheet from '../../../../_components/ConfirmBottomSheet'
import OrderItemPagination from '../../../../_components/OrderItemPagination'
import { usePagination } from '../../../../_hooks/usePagination'

function formatRecoveryOption(option: RecoveryOption): string {
  switch (option) {
    case 'DISCARD':
      return '받지 않음'
    case 'RAW':
      return '낱장으로 받음'
    case 'SPRING':
      return '스프링 제본'
    default:
      return String(option)
  }
}

interface OrderItemsSectionProps {
  onAddItem: () => void
  onEditItem: (doc: OrderDocuments, index: number) => void
}

export const OrderItemsSection = memo(function OrderItemsSection({
  onAddItem,
  onEditItem,
}: OrderItemsSectionProps) {
  const { watch, getValues, setValue } = useFormContext()
  const { open: openSheet, close: closeSheet } = useBottomSheet()
  const { showToast } = useToast()
  const documents = watch('documents') as OrderDocuments[]
  const { currentPage, totalPages, currentItems, goToPrevPage, goToNextPage } =
    usePagination(documents)

  const totalDocuments = documents.length
  const totalPrice = documents.reduce(
    (sum, doc) => sum + doc.recovery_price + doc.document_price + doc.ocr_price,
    0
  )

  const onDeleteConfirm = (index: number) => {
    if (index !== null) {
      // 배열에서 아이템 직접 삭제
      const newDocuments = [...getValues('documents')]
      newDocuments.splice(index, 1)
      setValue('documents', newDocuments)

      showToast('책을 주문 내역에서 삭제했어요', 'default')
    }

    closeSheet()
  }

  const handleDeleteItem = (index: number) => {
    openSheet(
      <ConfirmBottomSheet
        title={`주문 내역에 담은 책을\n삭제하시겠어요?`}
        description="책을 삭제하시면 작성하신 내용이 모두 사라져서 처음부터 다시 작성해야해요."
        confirmText="책 삭제하기"
        cancelText="책 유지하기"
        onConfirm={() => onDeleteConfirm(index)}
      />
    )
  }

  return (
    <section className="mb-8">
      <h2 className="h3 text-text-normal mb-[6px]">주문 내역</h2>
      <div className="mb-4 flex items-center gap-[6px] rounded-[100px] bg-[rgba(123,0,255,0.10)] p-1">
        <div className="bg-other rounded-[100px] px-2 py-[2px]">
          <p className="text-xs font-semibold text-white">EVENT</p>
        </div>
        <p className="btn1 text-other">지금만 무료! ~25.12.31 까지</p>
      </div>
      {currentItems.length > 0 ? (
        <>
          <div className="space-y-2">
            {currentItems.map((doc, index) => (
              <div
                key={index}
                className="border-black-200 rounded-md border bg-[#F2F7FF] p-3"
              >
                <div className="border-black-100 flex items-center justify-between border-b pb-2">
                  <div className="flex items-center">
                    <h3 className="text-text-normal btn1">{doc.name}</h3>
                    <button
                      type="button"
                      onClick={() => onEditItem(doc, index)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="none"
                        viewBox="0 0 16 16"
                      >
                        <rect
                          width="3.952"
                          height="9.484"
                          x="7.102"
                          y="11.496"
                          fill="#ADB3BE"
                          rx="0.79"
                          transform="rotate(-135 7.102 11.496)"
                        ></rect>
                        <path
                          fill="#ADB3BE"
                          d="M3.797 12.292a.25.25 0 0 1-.305-.304l.595-2.337a.25.25 0 0 1 .42-.116l1.742 1.743a.25.25 0 0 1-.115.42z"
                        ></path>
                      </svg>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleDeleteItem((currentPage - 1) * 5 + index)
                    }
                    aria-label="삭제"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="none"
                      viewBox="0 0 16 16"
                    >
                      <path
                        fill="#838A94"
                        d="M11.574 3.574a.6.6 0 0 1 .849.849L8.847 7.998l3.576 3.576.041.046a.6.6 0 0 1-.844.844l-.046-.041-3.576-3.576-3.575 3.576a.6.6 0 1 1-.849-.849L7.15 7.998 3.574 4.423l-.041-.046a.6.6 0 0 1 .844-.844l.046.041L7.998 7.15z"
                      ></path>
                    </svg>
                  </button>
                </div>
                <div className="caption1 text-text-alternative pt-2">
                  <div className="body2 text-text-alternative flex items-center justify-between">
                    <p>페이지 수: {doc.page_count}P</p>
                    <p>+{doc.document_price.toLocaleString()}원</p>
                  </div>
                  <div className="body2 text-text-alternative my-[2px] flex items-center justify-between">
                    <p>
                      복원 옵션: {formatRecoveryOption(doc.recovery_option)}
                    </p>
                    <p>+{doc.recovery_price}원</p>
                  </div>
                  <div className="body2 text-text-alternative flex items-center justify-between">
                    <p>
                      OCR 글자인식: {doc.is_ocr_enabled ? '사용' : '미사용'}
                    </p>
                    <p>+{doc.ocr_price}원</p>
                  </div>
                </div>
                <div className="text-text-normal btn1 mt-2 text-right">
                  {(
                    doc.document_price +
                    doc.recovery_price +
                    doc.ocr_price
                  ).toLocaleString()}
                  원
                </div>
              </div>
            ))}
            <p className="caption1 text-text-alternative mt-1">
              *책 1권이 1,000 페이지 이상일 경우 PDF는 나눠서 발송됩니다.
            </p>
          </div>

          <OrderItemPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPrev={goToPrevPage}
            onNext={goToNextPage}
          />
        </>
      ) : (
        <div className="bg-black-50 flex flex-col items-center justify-center gap-2 rounded-md p-4 text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="26"
            height="19"
            fill="none"
            viewBox="0 0 26 19"
          >
            <path
              fill="#fff"
              stroke="#5592FC"
              strokeWidth="0.854"
              d="M17.933.927c-1.8 0-3.458.95-4.68 2.544-1.222 1.593-1.99 3.813-1.99 6.283s.768 4.69 1.99 6.283 2.88 2.544 4.68 2.544 3.456-.95 4.678-2.544c1.223-1.594 1.991-3.813 1.991-6.283s-.768-4.69-1.99-6.283c-1.223-1.594-2.88-2.544-4.68-2.544Z"
            />
            <path
              fill="#fff"
              stroke="#5592FC"
              strokeWidth="0.854"
              d="M7.222.927c-1.8 0-3.458.95-4.68 2.544C1.32 5.064.552 7.284.552 9.754s.768 4.69 1.99 6.283 2.88 2.544 4.68 2.544 3.456-.95 4.678-2.544c1.223-1.594 1.992-3.813 1.992-6.283s-.77-4.69-1.992-6.283C10.678 1.877 9.02.927 7.222.927Z"
            />
            <ellipse
              cx="2.519"
              cy="5.556"
              fill="#5592FC"
              rx="2.519"
              ry="5.556"
              transform="matrix(-1 0 0 1 24.547 4.54)"
            ></ellipse>
            <path
              fill="#fff"
              stroke="#5592FC"
              strokeWidth="0.854"
              d="M24.117 10.866a2.66 2.66 0 0 0-4.178 0c.019 1.25.284 2.358.688 3.148.43.841.95 1.209 1.401 1.209s.97-.368 1.4-1.21c.405-.79.67-1.897.69-3.147Z"
            />
            <ellipse
              cx="2.519"
              cy="5.556"
              fill="#5592FC"
              rx="2.519"
              ry="5.556"
              transform="matrix(-1 0 0 1 13.832 4.54)"
            ></ellipse>
            <path
              fill="#fff"
              stroke="#5592FC"
              strokeWidth="0.854"
              d="M13.402 10.866a2.66 2.66 0 0 0-4.177 0c.018 1.25.283 2.358.687 3.148.43.841.95 1.209 1.401 1.209s.97-.368 1.4-1.21c.405-.79.67-1.897.69-3.147Z"
            />
          </svg>
          <div>
            <p className="text-text-normal btn1">주문 내역이 없어요.</p>
            <p className="caption1 text-text-alternative">
              ‘책 추가’를 통해 주문을 추가할 수 있어요.
            </p>
          </div>
        </div>
      )}
      {documents.length < 20 && (
        <Button
          type="button"
          variant="secondary"
          size="md"
          className="mb-3 mt-2 w-full"
          onClick={onAddItem}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="17"
            height="17"
            fill="none"
            viewBox="0 0 17 17"
          >
            <path
              fill="#5592FC"
              d="M8.5 3.233a.6.6 0 0 1 .6.6V7.9h4.068l.06.003a.6.6 0 0 1 0 1.194l-.06.003H9.101v4.067l-.003.06a.6.6 0 0 1-1.194 0l-.003-.06V9.1H3.834a.6.6 0 1 1 0-1.2h4.067V3.833a.6.6 0 0 1 .6-.6"
            ></path>
          </svg>{' '}
          책 추가
        </Button>
      )}

      <div className="border-black-100 flex items-center justify-end border-t pt-3">
        <span className="body1 text-text-alternative mr-1">{`(${totalDocuments}권)`}</span>
        <span className="h2 text-black">
          총{' '}
          <span className="h2 text-blue-primary">
            {totalPrice.toLocaleString()}
          </span>
          <span className="h2 text-black">원</span>
        </span>
      </div>
    </section>
  )
})
