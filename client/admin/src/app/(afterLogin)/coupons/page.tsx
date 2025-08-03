'use client'

import type { CouponFormat, CouponStatus, CouponType } from '@/api/coupon'
import { type CouponOverviewsParams } from '@/api/coupon'
import { useDeleteCouponTemplate } from '@/api/coupon/mutations'
import { useGetCouponOverviews } from '@/api/coupon/queries'
import SizeDropdown from '@/app/_components/SizeDropdown'
import { Dropdown, FilterButton } from '@/components'
import { AdminAltModal } from '@/components/common'
import { Pagination } from '@/components/Pagination'
import { DataTable } from '@/components/Table/DataTable'
import { AdminButton } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import type { PageInfo } from '@tookscan/types'
import { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { CouponColumn } from './_component/CouponColumn'
import { CouponCreateListModal } from './_component/CouponCreateListModal'
import { CouponUsedListModal } from './_component/CouponUsedListModal'
import CreateCouponModal from './_component/CreateCouponModal'

const initialValues = {
  page: 1,
  size: 10,
  status: undefined,
  format: undefined,
  type: undefined,
}

export default function CouponPage() {
  const methods = useForm<Partial<CouponOverviewsParams>>({
    defaultValues: {
      ...initialValues,
      size: 10,
      page: 1,
      status: undefined,
      format: undefined,
      type: undefined,
    },
    mode: 'onChange',
  })
  const { setValue, watch } = methods
  const params = watch()
  const { data: couponOverviews, isLoading } = useGetCouponOverviews({
    page: params.page ?? 1,
    size: params.size ?? 10,
    status: params.status,
    format: params.format,
    type: params.type,
  })
  const [pageInfo, setPageInfo] = useState<PageInfo>({
    total_item: 0,
    total_page: 0,
    current_page: 1,
    page_size: 10,
  })
  const [couponStatusCount, setCouponStatusCount] = useState<{
    [key: string]: number
  }>({
    ALL: 0,
    WAITING: 0,
    ACTIVE: 0,
    INACTIVE: 0,
  })

  const couponStatusOptions = [
    {
      value: 'ALL',
      label: '전체',
      count: couponStatusCount.ALL,
    },
    {
      value: 'WAITING',
      label: '대기',
      count: couponStatusCount.WAITING,
    },
    {
      value: 'ACTIVE',
      label: '진행중',
      count: couponStatusCount.ACTIVE,
    },
    {
      value: 'INACTIVE',
      label: '완료',
      count: couponStatusCount.INACTIVE,
    },
  ]

  const [isFilterOpen, setIsFilterOpen] = useState(false)

  useEffect(() => {
    if (!couponOverviews?.data.page_info) return
    setPageInfo(
      couponOverviews?.data.page_info ?? {
        total_item: 0,
        total_page: 0,
        current_page: 1,
        page_size: 10,
      }
    )
    setCouponStatusCount({
      ALL: couponOverviews?.data.total_count ?? 0,
      WAITING: couponOverviews?.data.waiting_count ?? 0,
      ACTIVE: couponOverviews?.data.active_count ?? 0,
      INACTIVE: couponOverviews?.data.inactive_count ?? 0,
    })
  }, [couponOverviews])

  const { openModal, closeModal } = useModal()

  const handleOpenDetail = (couponId: string) => {
    openModal(<div>서버 개발중 {couponId} </div>)
  }

  const handleNewCoupon = () => {
    openModal(<CreateCouponModal />)
  }

  // 쿠폰 발급
  const handleOpenUsedList = (couponId: string) => {
    openModal(
      <CouponUsedListModal couponId={couponId} closeModal={closeModal} />
    )
  }

  const handleOpenList = (couponId: string) => {
    openModal(
      <CouponCreateListModal couponId={couponId} closeModal={closeModal} />
    )
  }

  const { mutate: deleteCouponTemplate } = useDeleteCouponTemplate()
  const handleDeleteCoupon = (couponId: string) => {
    openModal(
      <AdminAltModal
        title="쿠폰 템플릿 삭제"
        isError
        image="/images/cancel-image.png"
        description={<>해당 쿠폰 템플릿을 삭제하시겠습니까?</>}
        handleChangeOrderStatus={() => {
          deleteCouponTemplate(couponId)
          closeModal()
        }}
        closeModal={closeModal}
      />
    )
  }

  return (
    <FormProvider {...methods}>
      <div className="flex flex-1 flex-col bg-white p-6">
        <div className="mb-6">
          <div className="mb-6 flex gap-4">
            {couponStatusOptions.map((option) => (
              <label
                key={option.value}
                className="flex cursor-pointer items-center gap-2"
              >
                <input
                  type="radio"
                  value={option.value}
                  checked={
                    option.value === 'ALL'
                      ? params.status === undefined || params.status === 'ALL'
                      : option.value === params.status
                  }
                  onChange={() => {
                    setValue('status', option.value as CouponStatus)
                  }}
                  className="text-blue-primary"
                />
                <span className="text-sm font-medium">
                  {option.label} {option.count}
                </span>
              </label>
            ))}
          </div>
        </div>
        <div className="mb-5 flex justify-between">
          <span className="h3">
            총 <span className="text-blue-primary">{pageInfo.total_item}</span>
            건
          </span>
          <div className="flex gap-2">
            {isFilterOpen && (
              <>
                <Dropdown
                  options={FORMOPTION}
                  onChange={(value) => {
                    setValue('format', value as CouponFormat)
                  }}
                  value={params.format}
                  placeholder="쿠폰 형식"
                  variant={!!params.format ? 'secondary' : 'default'}
                />
                <Dropdown
                  options={TYPEOPTION}
                  onChange={(value) => {
                    setValue('type', value as CouponType)
                  }}
                  className="w-[215px]"
                  value={params.type}
                  placeholder="쿠폰 종류"
                  variant={!!params.type ? 'secondary' : 'default'}
                />
              </>
            )}
            <FilterButton
              isFilterOpen={isFilterOpen}
              onClick={() => {
                const newIsFilterOpen = !isFilterOpen
                if (!newIsFilterOpen) {
                  setValue('format', undefined)
                  setValue('type', undefined)
                }
                setIsFilterOpen(newIsFilterOpen)
              }}
            />
            <SizeDropdown
              size={params.size ?? 10}
              onChangSize={(value) => {
                setValue('size', value)
              }}
            />
          </div>
        </div>
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          <div className="flex-1">
            <DataTable
              data={couponOverviews?.data.coupons ?? []}
              columns={CouponColumn({
                handleOpenDetail,
                handleOpenUsedList,
                handleOpenList,
                handleDeleteCoupon,
              })}
            />
            {/* <DataTable
              data={data?.data.issued_coupons ?? []}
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
                    return (
                      <div>
                        <span>{created_at}</span>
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
                    return (
                      <div>
                        <span>{end_at}</span>
                      </div>
                    )
                  },
                },
              ]}
            /> */}
          </div>
        )}

        <div className="flex w-full items-center justify-between">
          <div></div>
          <Pagination
            totalPages={pageInfo.total_page}
            currentPage={params.page ?? 1}
            onPageChange={(page: number): void => {
              setValue('page', page)
            }}
          />
          <AdminButton onClick={handleNewCoupon}>쿠폰 등록</AdminButton>
        </div>
      </div>
    </FormProvider>
  )
}

const FORMOPTION = [
  {
    value: 'DEFINED',
    label: '상태: 코드 지정',
  },
  {
    value: 'AUTO_GENERATED',
    label: '상태: 자동 발행',
  },
]
const TYPEOPTION = [
  {
    value: 'PERCENTAGE',
    label: '쿠폰 종류: 퍼센트 금액 할인',
  },
  {
    value: 'AMOUNT',
    label: '쿠폰 종류: 지정 금액 할인',
  },
  {
    value: 'DELIVERY_PRICE_FREE',
    label: '쿠폰 종류: 배송비 무료',
  },
  {
    value: 'OCR_FREE',
    label: '쿠폰 종류: OCR 무료',
  },
]
