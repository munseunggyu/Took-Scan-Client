import { downloadIssuedCouponExcel } from '@/api/coupon/apis'
import { useGetIssuedCouponOverviews } from '@/api/coupon/queries'
import { Pagination } from '@/components/Pagination'
import { DataTable } from '@/components/Table/DataTable'
import { AdminButton, Checkbox, Icon } from '@tookscan/components'
import dayjs from 'dayjs'
import Link from 'next/link'
import { useMemo, useState } from 'react'

interface Props {
  couponId: string
  closeModal: () => void
}

export function CouponCreateListModal({ couponId, closeModal }: Props) {
  const [page, setPage] = useState(1)
  const { data } = useGetIssuedCouponOverviews({
    id: couponId,
    size: 10,
    page,
  })
  const issuedCouponOverviews = data?.data

  const handleDownloadExcel = async () => {
    try {
      const blob = await downloadIssuedCouponExcel(couponId)

      // 파일명 생성 (현재 날짜 + 쿠폰명)
      const date = new Date().toISOString().split('T')[0]
      const fileName = `쿠폰_발행목록_${issuedCouponOverviews?.name || 'unknown'}_${date}.xlsx`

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
    return issuedCouponOverviews?.issued_coupons
  }, [issuedCouponOverviews?.issued_coupons])

  if (!dataSource) return null
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-[1000px] overflow-hidden rounded-md bg-white shadow-lg">
        <div className="flex items-center justify-between bg-black px-5 py-4 text-white">
          <h3>쿠폰 생성 리스트</h3>
          <button onClick={closeModal}>
            <Icon id="close" width={20} height={20} />
          </button>
        </div>
        <div className="space-y-4 px-5 pb-5 pt-[40px]">
          <div className="h3">[TAG: {issuedCouponOverviews?.tag}]</div>
          <div className="flex items-center justify-between">
            <div>
              쿠폰명:
              {issuedCouponOverviews?.name}
            </div>
            <AdminButton onClick={handleDownloadExcel}>
              엑셀 다운로드
            </AdminButton>
          </div>
          <div className="h3">
            총 {issuedCouponOverviews?.page_info?.total_item}건
          </div>
          <DataTable
            data={dataSource}
            columns={[
              {
                accessorKey: 'code',
                header: '쿠폰 코드',
                enableSorting: false,
                size: 100,
                cell: ({ row }) => {
                  const code = row.getValue('code') as string
                  return (
                    <div>
                      <span>{code}</span>
                    </div>
                  )
                },
              },
              {
                accessorKey: 'created_at',
                header: '발행일 ',
                enableSorting: false,
                size: 100,
                cell: ({ row }) => {
                  const created_at = row.getValue('created_at') as string
                  if (!created_at) return '-'
                  return (
                    <div>
                      <span>{formatDate(created_at)}</span>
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
                accessorKey: 'is_used',
                header: '사용여부 ',
                enableSorting: false,
                size: 100,
                cell: ({ row }) => {
                  const is_used = row.getValue('is_used') as boolean
                  return (
                    <div>
                      <Checkbox readOnly checked={is_used} />
                    </div>
                  )
                },
              },
              {
                accessorKey: 'order',
                header: '관리 ',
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
            ]}
          />
          <div className="mb-4 flex flex-col items-center justify-center gap-5">
            <Pagination
              totalPages={issuedCouponOverviews?.page_info?.total_page ?? 0}
              currentPage={issuedCouponOverviews?.page_info?.current_page ?? 1}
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
  return dayjs(date).format('YYYY.MM.DD HH:mm')
}
