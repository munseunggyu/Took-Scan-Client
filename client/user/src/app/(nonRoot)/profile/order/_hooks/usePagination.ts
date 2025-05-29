import { useMemo, useState } from 'react'

const ITEMS_PER_PAGE = 5
/**
 * 재사용 가능한 페이지네이션 훅
 * @param items 전체 배열 데이터
 * @param itemsPerPage 페이지당 아이템 수
 */
export function usePagination<T>(items: T[], itemsPerPage = ITEMS_PER_PAGE) {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(items.length / itemsPerPage)),
    [items.length, itemsPerPage]
  )

  const currentItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return items.slice(start, start + itemsPerPage)
  }, [items, currentPage, itemsPerPage])

  const goToPrevPage = () => setCurrentPage((p) => Math.max(1, p - 1))
  const goToNextPage = () => setCurrentPage((p) => Math.min(totalPages, p + 1))

  return {
    currentPage,
    totalPages,
    currentItems,
    goToPrevPage,
    goToNextPage,
    setPage: setCurrentPage,
  }
}
