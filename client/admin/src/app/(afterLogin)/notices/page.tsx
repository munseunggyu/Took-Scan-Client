'use client'

import { useGetNoticeOverviews } from '@/api/notices/queries'
import SizeDropdown from '@/app/_components/SizeDropdown'
import { Pagination } from '@/components'
import { AdminSearchBar } from '@/components/AdminSearchBar'
import { NoticeColumns } from '@/components/Columns/NoticeColumns'
import { FilterButton } from '@/components/FilterButton'
import { DataTable } from '@/components/Table/DataTable'
import type { NoticeSearchParams } from '@/types/api/notices'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

const NoticeViewsPage = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [pageInfo, setPageInfo] = useState({
    total_page: 0,
    total_item: 0,
    current_page: 0,
  })

  // URL 파라미터를 API 파라미터로 변환
  const apiParams: NoticeSearchParams = {
    page: Number(searchParams.get('page')) || 1,
    size: Number(searchParams.get('size')) || 10,
    search: searchParams.get('search') || undefined,
    'search-type': searchParams.get('searchType') || undefined,
    sort: searchParams.get('sort') || 'created-at',
    direction: (searchParams.get('direction') as 'ASC' | 'DESC') || 'DESC',
    'start-date': searchParams.get('startDate') || undefined,
    'end-date': searchParams.get('endDate') || undefined,
    'is-public':
      searchParams.get('isPublic') === 'true'
        ? true
        : searchParams.get('isPublic') === 'false'
          ? false
          : undefined,
  }

  const { data, isLoading } = useGetNoticeOverviews(apiParams)
  const methods = useForm()

  const onSearch = (params: {
    searchType: string
    searchQuery: string
    startDate: string | null
    endDate: string | null
  }) => {
    const newSearchParams = new URLSearchParams(searchParams.toString())
    newSearchParams.set('page', '1')
    newSearchParams.set('search', params.searchQuery)
    newSearchParams.set('searchType', params.searchType)
    if (params.startDate) newSearchParams.set('startDate', params.startDate)
    if (params.endDate) newSearchParams.set('endDate', params.endDate)
    router.push(`?${newSearchParams.toString()}`)
  }

  const onReset = () => {
    router.push('/notices')
  }

  const handleRegister = () => {
    router.push('/notices/add')
  }

  const handleRowClick = (row: { id: string }) => {
    router.push(`/notices/${row.id}`)
  }

  useEffect(() => {
    if (!data?.data) return
    setPageInfo({
      total_page: data.data.page_info.total_page,
      total_item: data.data.page_info.total_item,
      current_page: data.data.page_info.current_page,
    })
  }, [data])

  const notices = data?.data?.notices || []
  const totalCount = data?.data?.page_info?.total_item || 0

  return (
    <div className="flex flex-1 flex-col">
      {/* 검색 및 필터 영역 */}
      <div className="flex flex-col gap-4 rounded-2xl bg-white p-4">
        {/* 검색 및 기간 필터 */}
        <div className="mb-6">
          <FormProvider {...methods}>
            <AdminSearchBar
              label="공지 검색"
              options={[
                { label: '전체', value: 'all' },
                { label: '제목', value: 'title' },
                { label: '내용', value: 'content' },
              ]}
              searchType={searchParams.get('searchType') || 'all'}
              searchQuery={searchParams.get('search') || ''}
              startDate={searchParams.get('startDate') || null}
              endDate={searchParams.get('endDate') || null}
              initialValues={{
                searchType: 'all',
                searchQuery: '',
                startDate: null,
                endDate: null,
              }}
              onSearch={onSearch}
              onReset={onReset}
            />
          </FormProvider>
        </div>

        {/* 결과 요약 및 필터 옵션 */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="h3">총</h3>
            <div className="h3 text-blue-primary">{totalCount}</div>
            <h3 className="h3">건</h3>
          </div>
          <div className="flex items-center gap-2">
            <FilterButton
              isFilterOpen={false}
              onClick={() => {
                // 필터 기능 구현 예정
              }}
            />
            <SizeDropdown
              size={Number(searchParams.get('size')) || 10}
              onChangSize={(value) => {
                const newSearchParams = new URLSearchParams(
                  searchParams.toString()
                )
                newSearchParams.set('size', String(value))
                newSearchParams.set('page', '1')
                router.push(`?${newSearchParams.toString()}`)
              }}
            />
            <button
              onClick={handleRegister}
              className="body2 flex items-center justify-center rounded-lg bg-blue-500 p-3 text-white hover:bg-blue-600"
            >
              등록
            </button>
          </div>
        </div>

        {/* 공지사항 목록 영역 */}
        <section className="flex flex-1 flex-col space-y-6 p-6">
          {isLoading && (
            <div className="flex flex-1 items-center justify-center">
              Loading...
            </div>
          )}

          <DataTable
            data={notices}
            columns={NoticeColumns()}
            onRowClick={handleRowClick}
          />

          {/* 페이지네이션 */}
          <div className="flex justify-center">
            <Pagination
              totalPages={pageInfo.total_page || 0}
              currentPage={pageInfo.current_page || 1}
              onPageChange={(value) => {
                const newSearchParams = new URLSearchParams(
                  searchParams.toString()
                )
                newSearchParams.set('page', String(value))
                router.push(`?${newSearchParams.toString()}`)
              }}
            />
          </div>
        </section>
      </div>
    </div>
  )
}

export default NoticeViewsPage
