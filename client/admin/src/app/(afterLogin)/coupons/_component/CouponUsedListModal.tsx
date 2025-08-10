import { downloadUsedCouponExcel } from '@/api/coupon/apis'
import { useGetUsedCouponOverviews } from '@/api/coupon/queries'
import { Dropdown } from '@/components'
import { Pagination } from '@/components/Pagination'
import { DataTable } from '@/components/Table/DataTable'
import { AdminButton, Icon, InputField } from '@tookscan/components'
import { formatWon } from '@tookscan/utils'
import dayjs from 'dayjs'
import Link from 'next/link'
import { useMemo, useState } from 'react'

interface Props {
  couponId: string
  closeModal: () => void
}

export function CouponUsedListModal({ couponId, closeModal }: Props) {
  const [page, setPage] = useState(1)
  const [searchParams, setSearchParams] = useState({
    searchType: 'all',
    searchQuery: '',
  })
  const [search, setSearch] = useState({
    searchType: '',
    searchQuery: '',
  })
  const { data } = useGetUsedCouponOverviews({
    id: couponId,
    size: 10,
    page,
    // 조회 버튼 클릭 시 적용
    search: search.searchQuery,
    searchType: search.searchType || 'all',
  })
  const usedCouponOverviews = data?.data
  const handleSearch = () => {
    setSearch({
      searchType: searchParams.searchType,
      searchQuery: searchParams.searchQuery,
    })
  }
  const handleReset = () => {
    setSearchParams({
      searchType: 'all',
      searchQuery: '',
    })
    setSearch({
      searchType: '',
      searchQuery: '',
    })
  }

  const handleDownloadExcel = async () => {
    try {
      const blob = await downloadUsedCouponExcel(couponId)

      // 파일명 생성 (현재 날짜 + 쿠폰명)
      const date = new Date().toISOString().split('T')[0]
      const fileName = `쿠폰_사용내역_${usedCouponOverviews?.name || 'unknown'}_${date}.xlsx`

      // blob을 다운로드 링크로 변환
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = fileName
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('엑셀 다운로드 실패:', error)
      alert('엑셀 다운로드에 실패했습니다.')
    }
  }

  const dataSource = useMemo(() => {
    return usedCouponOverviews?.used_coupons
  }, [usedCouponOverviews?.used_coupons])

  const searchOptions = [
    { label: '전체', value: 'all' },
    { label: '이름', value: 'USER_NAME' },
    { label: '주문 번호', value: 'ORDER_NUMBER' },
    { label: '쿠폰 번호', value: 'COUPON_CODE' },
  ]

  if (!dataSource) return null
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-[1100px] overflow-hidden rounded-md bg-white shadow-lg">
        <div className="flex items-center justify-between bg-black px-5 py-4 text-white">
          <h3>쿠폰 사용 내역</h3>
          <button onClick={closeModal}>
            <Icon id="close" width={20} height={20} />
          </button>
        </div>
        <div className="space-y-4 px-5 pb-5 pt-[40px]">
          <div className="border-blue-primary/30 flex rounded-xl border bg-[#F2F7FF80]/50 p-5">
            <Dropdown
              options={searchOptions}
              value={searchParams.searchType}
              onChange={(value) => {
                setSearchParams({
                  ...searchParams,
                  searchType: value as string,
                })
              }}
            />
            <InputField
              value={searchParams.searchQuery}
              className="ml-2 mr-3 max-w-[400px]"
              onChange={(e) => {
                setSearchParams({
                  ...searchParams,
                  searchQuery: e.target.value,
                })
              }}
              placeholder="검색어 입력"
            />
            <AdminButton
              variant="secondary"
              className="mr-2 !text-[14px]"
              onClick={handleReset}
            >
              초기화
            </AdminButton>
            <AdminButton className="!text-[14px]" onClick={handleSearch}>
              조회
            </AdminButton>
            <AdminButton
              variant="secondary"
              className="ml-auto !text-[14px]"
              onClick={handleDownloadExcel}
            >
              엑셀 다운로드
            </AdminButton>
          </div>
          <div className="h3 flex justify-between">
            <span>사용 / 발행 - 서버 개발중</span>
            <span>쿠폰명: {usedCouponOverviews?.name}</span>
          </div>
          <DataTable
            data={dataSource ?? []}
            columns={[
              {
                accessorKey: 'user_info',
                header: '이름(계정)',
                enableSorting: false,
                size: 100,
                cell: ({ row }) => {
                  const user_info = row.getValue('user_info') as string
                  return (
                    <div>
                      <span>{user_info}</span>
                    </div>
                  )
                },
              },
              {
                accessorKey: 'issued_at',
                header: '발행일 ',
                enableSorting: false,
                size: 100,
                cell: ({ row }) => {
                  const issued_at = row.getValue('issued_at') as string
                  if (!issued_at) return '-'
                  return (
                    <div>
                      <span>{formatDate(issued_at)}</span>
                    </div>
                  )
                },
              },
              {
                accessorKey: 'end_at',
                header: '만료일 ',
                enableSorting: false,
                size: 100,
                cell: ({ row }) => {
                  const end_at = row.getValue('end_at') as string
                  if (!end_at) return '-'
                  return (
                    <div>
                      <span>{formatDate(end_at)}</span>
                    </div>
                  )
                },
              },
              {
                accessorKey: 'used_at',
                header: '사용일',
                enableSorting: false,
                size: 100,
                cell: ({ row }) => {
                  const used_at = row.getValue('used_at') as string
                  if (!used_at) return '-'
                  return (
                    <div>
                      <span>{formatDate(used_at)}</span>
                    </div>
                  )
                },
              },
              {
                accessorKey: 'order',
                header: '주문번호',
                enableSorting: false,
                size: 100,
                cell: ({ row }) => {
                  const order = row.getValue('order') as {
                    id: string
                    order_number: string
                  }
                  if (!order) return '-'
                  return (
                    <div>
                      <Link
                        className="underline"
                        href={`/orders/list/${order?.id}`}
                        onClick={closeModal}
                      >
                        {order?.order_number}
                      </Link>
                    </div>
                  )
                },
              },
              {
                accessorKey: 'discount_amount',
                header: '할인 금액',
                enableSorting: false,
                size: 100,
                cell: ({ row }) => {
                  const discount_amount = row.getValue(
                    'discount_amount'
                  ) as number
                  if (!discount_amount) return '-'
                  return (
                    <div>
                      <span>{formatWon(discount_amount)}</span>
                    </div>
                  )
                },
              },
              {
                accessorKey: 'code',
                header: '쿠폰 번호',
                enableSorting: false,
                size: 100,
                cell: ({ row }) => {
                  const code = row.getValue('code') as string
                  if (!code) return '-'
                  return (
                    <div>
                      <span>{code}</span>
                    </div>
                  )
                },
              },
            ]}
          />
          <div className="mb-4 flex flex-col items-center justify-center gap-5">
            <Pagination
              totalPages={usedCouponOverviews?.page_info?.total_page ?? 0}
              currentPage={usedCouponOverviews?.page_info?.current_page ?? 1}
              onPageChange={(page) => {
                setPage(page)
              }}
            />
            <AdminButton variant="secondary" onClick={closeModal}>
              닫기
            </AdminButton>
          </div>
        </div>
      </div>
    </div>
  )
}

const formatDate = (date: string) => {
  return dayjs(date).format('YYYY.MM.DD')
}
