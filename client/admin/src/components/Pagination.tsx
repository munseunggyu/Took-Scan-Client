'use client'

import { Icon } from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import { useState } from 'react'

interface PaginationProps {
  totalPages: number
  onPageChange: (page: number) => void
}

export const Pagination = ({ totalPages, onPageChange }: PaginationProps) => {
  const [currentPage, setCurrentPage] = useState(1)
  const [inputPage, setInputPage] = useState<string | null>(null)
  const { showToast } = useToast()

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
      onPageChange(page)
    }
    setInputPage(null)
  }

  const handleNextGroup = () => {
    handlePageChange(Math.min(currentPage + 5, totalPages))
  }

  const handlePrevGroup = () => {
    handlePageChange(Math.max(currentPage - 5, 1))
  }

  const getPageNumbers = () => {
    if (totalPages <= 6) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }

    if (currentPage <= 4) {
      return [1, 2, 3, 4, 5, '...', totalPages]
    }

    if (currentPage >= totalPages - 3) {
      return [
        1,
        '...',
        totalPages - 4,
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ]
    }

    return [
      1,
      '...',
      currentPage - 2,
      currentPage - 1,
      currentPage,
      currentPage + 1,
      currentPage + 2,
      '...',
      totalPages,
    ]
  }

  const pageNumbers = getPageNumbers()

  return (
    <div className="flex items-center gap-6">
      {/* (<<) 더블 왼쪽 이동 */}
      <button
        onClick={() => handlePageChange(1)}
        disabled={currentPage === 1}
        className="text-black-normal flex h-[1.5625rem] w-[1.5625rem] items-center justify-center rounded-md bg-blue-secondary disabled:opacity-50"
      >
        <Icon id="backArrow" width={14} height={14} />
        <Icon id="backArrow" width={14} height={14} />
      </button>

      {/* (<) 이전 그룹 이동 */}
      <button
        onClick={handlePrevGroup}
        disabled={currentPage === 1}
        className="text-black-normal flex h-[1.5625rem] w-[1.5625rem] items-center justify-center rounded-md bg-blue-secondary disabled:opacity-50"
      >
        <Icon id="backArrow" width={14} height={14} />
      </button>

      {pageNumbers.map((page, index) => (
        <div key={index}>
          {inputPage !== null && page === '...' ? (
            <input
              autoFocus
              value={inputPage}
              onChange={(e) => setInputPage(e.target.value.replace(/\D/g, ''))}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const pageNumber = Number(inputPage)
                  if (
                    !isNaN(pageNumber) &&
                    pageNumber >= 1 &&
                    pageNumber <= totalPages
                  ) {
                    handlePageChange(pageNumber)
                  } else {
                    showToast(
                      '올바른 페이지 번호를 입력하세요.',
                      'error',
                      'alert-circle'
                    )
                    setInputPage('')
                  }
                }
                if (e.key === 'Escape') {
                  setInputPage(null)
                }
              }}
              className="text-black-normal h-[1.5625rem] w-[1.5625rem] rounded-md bg-blue-secondary text-center focus:outline-none"
            />
          ) : (
            <button
              onClick={() => {
                if (page === '...') {
                  setInputPage('')
                } else {
                  handlePageChange(page as number)
                }
              }}
              disabled={page === '...' && inputPage !== null}
              className={`flex h-[1.5625rem] w-[1.5625rem] items-center justify-center rounded-md ${
                page === currentPage
                  ? 'bg-blue-primary text-white'
                  : 'text-black-normal bg-blue-secondary'
              } cursor-pointer`}
            >
              {page}
            </button>
          )}
        </div>
      ))}

      {/* (>) 다음 그룹 이동 */}
      <button
        onClick={handleNextGroup}
        disabled={currentPage === totalPages}
        className="text-black-normal flex h-[1.5625rem] w-[1.5625rem] items-center justify-center rounded-md bg-blue-secondary disabled:opacity-50"
      >
        <Icon id="backArrow" width={14} height={14} className="rotate-180" />
      </button>

      {/* (>>) 더블 오른쪽 이동 */}
      <button
        onClick={() => handlePageChange(totalPages)}
        disabled={currentPage === totalPages}
        className="text-black-normal flex h-[1.5625rem] w-[1.5625rem] items-center justify-center rounded-md bg-blue-secondary disabled:opacity-50"
      >
        <Icon id="backArrow" width={14} height={14} className="rotate-180" />
        <Icon id="backArrow" width={14} height={14} className="rotate-180" />
      </button>
    </div>
  )
}
