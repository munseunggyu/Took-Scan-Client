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
      <div className="flex gap-4">
        <button
          type="button"
          onClick={onPrev}
          disabled={!canPrev}
          className="border-black-100 flex h-9 w-9 items-center justify-center rounded-[100px] border bg-white"
          aria-label="이전 페이지"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="8"
            height="14"
            fill="none"
            viewBox="0 0 8 14"
          >
            <path
              stroke={canPrev ? '#3C3F44' : '#CFD3DA'}
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m6.826 12.512-6-6 6-6"
            ></path>
          </svg>
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!canNext}
          className="border-black-100 flex h-9 w-9 items-center justify-center rounded-[100px] border bg-white"
          aria-label="다음 페이지"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="8"
            height="14"
            fill="none"
            viewBox="0 0 8 14"
          >
            <path
              stroke={canNext ? '#3C3F44' : '#CFD3DA'}
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m.826.512 6 6-6 6"
            ></path>
          </svg>
        </button>
      </div>
    </div>
  )
}

export default OrderItemPagination
