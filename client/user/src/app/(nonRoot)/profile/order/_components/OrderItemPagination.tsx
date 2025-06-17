import clsx from 'clsx'
import React from 'react'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPrev: () => void
  onNext: () => void
}

const OrderItemPagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPrev,
  onNext,
}) => {
  const canPrev = currentPage > 1
  const canNext = currentPage < totalPages

  if (totalPages <= 1) return null

  return (
    <div className="mt-4 flex items-center justify-between">
      <div className="body2 bg-black-50 rounded-[100px] px-2 py-1 text-black">
        {currentPage}
        <span className="text-black-500"> / {totalPages}</span>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onPrev}
          disabled={!canPrev}
          className={clsx(
            'border-black-200 flex h-6 w-6 items-center justify-center rounded-md border',
            { 'bg-white': canPrev, 'bg-blue-disable': !canPrev }
          )}
          aria-label="이전 페이지"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="14"
            fill="none"
            viewBox="0 0 15 14"
          >
            <path
              fill={canPrev ? '#ADB3BE' : '#BFC4CD'}
              d="M8.878 3.13a.525.525 0 1 1 .743.743L6.49 7.002l3.13 3.128.036.04a.525.525 0 0 1-.739.739l-.04-.036-3.5-3.5a.525.525 0 0 1 0-.743z"
            ></path>
          </svg>
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!canNext}
          className={clsx(
            'border-black-200 flex h-6 w-6 items-center justify-center rounded-md border',
            { 'bg-white': canNext, 'bg-blue-disable': !canNext }
          )}
          aria-label="다음 페이지"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="14"
            fill="none"
            viewBox="0 0 15 14"
          >
            <path
              fill={canNext ? '#ADB3BE' : '#BFC4CD'}
              d="M5.378 3.13a.525.525 0 0 1 .703-.036l.04.036 3.5 3.5.036.04a.526.526 0 0 1 0 .663l-.036.04-3.5 3.5a.525.525 0 1 1-.743-.743l3.13-3.128-3.13-3.13-.036-.039a.525.525 0 0 1 .036-.703"
            ></path>
          </svg>
        </button>
      </div>
    </div>
  )
}

export default OrderItemPagination
