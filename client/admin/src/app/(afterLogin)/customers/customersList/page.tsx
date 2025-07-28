'use client'

import type { PageInfo } from '@/api'
import type { CustomerParams } from '@/api/account'
import { useCustomerSummaries } from '@/api/account'
import SizeDropdown from '@/app/_components/SizeDropdown'
import {
  AdminSearchBar,
  Dropdown,
  FilterButton,
  Pagination,
} from '@/components'
import { CustomerColumn } from '@/components/Columns/CustomerColumn'
import { DataTable } from '@/components/Table/DataTable'
import { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

const searchOptions = [
  {
    label: '전체',
    value: 'all',
  },
  {
    label: '이름',
    value: 'name',
  },
  {
    label: '전화번호',
    value: 'phone-number',
  },
  {
    label: '이메일',
    value: 'email',
  },
  {
    label: '메모',
    value: 'memo',
  },
]

// provider
const providerOptions = [
  {
    label: '가입방식: 전체',
    value: 'all',
  },
  {
    label: '가입방식: 툭스캔',
    value: 'DEFAULT',
  },
  {
    label: '가입방식: 카카오',
    value: 'KAKAO',
  },
  {
    label: '가입방식: 네이버',
    value: 'NAVER',
  },
  {
    label: '가입방식: 구글',
    value: 'GOOGLE',
  },
]
const statusOptions = [
  {
    label: '상태: 전체',
    value: 'all',
  },
  {
    label: '상태: 정상',
    value: 'enrolled',
  },
  {
    label: '상태: 탈퇴',
    value: 'withdrew',
  },
]

const CustomersList = () => {
  const initialValues = {
    searchType: 'all',
    searchQuery: '',
    startDate: null,
    endDate: null,
  }
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [pageInfo, setPageInfo] = useState<PageInfo>({
    total_item: 0,
    total_page: 0,
    current_page: 1,
    page_size: 10,
  })
  const methods = useForm<CustomerParams>({
    defaultValues: {
      ...initialValues,
      size: 10,
      page: 1,
      provider: undefined,
      status: undefined,
      direction: undefined,
      sort: undefined,
    },
    mode: 'onChange',
  })
  const { setValue, watch } = methods
  const formValues = watch()
  const size = formValues.size

  const { data: userSummaries } = useCustomerSummaries({
    ...formValues,
    provider: isFilterOpen ? formValues.provider : 'all',
    status: isFilterOpen ? formValues.status : 'all',
  })

  useEffect(() => {
    if (!userSummaries?.data.page_info) return
    setPageInfo(
      userSummaries?.data.page_info ?? {
        total_item: 0,
        total_page: 0,
        current_page: 1,
        page_size: 10,
      }
    )
  }, [userSummaries])

  return (
    <FormProvider {...methods}>
      <div className="flex flex-col gap-4">
        <div className="rounded-md bg-white p-6">
          <AdminSearchBar
            options={searchOptions}
            label="회원 검색"
            searchType={formValues.searchType}
            searchQuery={formValues.searchQuery}
            startDate={formValues.startDate}
            endDate={formValues.endDate}
            initialValues={initialValues}
          />
          <div className="mt-[48px] flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="h3 font-semibold">
                전체{' '}
                <span className="text-blue-primary">{pageInfo.total_item}</span>{' '}
                건
              </h3>
              <div className="flex gap-2">
                {isFilterOpen && (
                  <>
                    <Dropdown
                      options={statusOptions}
                      onChange={(value) => {
                        setValue('status', value as string)
                      }}
                      value={formValues.status}
                      placeholder="상태"
                      variant={!!formValues.status ? 'secondary' : 'default'}
                    />
                    <Dropdown
                      options={providerOptions}
                      onChange={(value) => {
                        setValue('provider', value as string)
                      }}
                      value={formValues.provider}
                      placeholder="가입방식"
                      variant={!!formValues.provider ? 'secondary' : 'default'}
                    />
                  </>
                )}
                <FilterButton
                  isFilterOpen={isFilterOpen}
                  onClick={() => {
                    const newIsFilterOpen = !isFilterOpen
                    if (!newIsFilterOpen) {
                      setValue('status', undefined)
                      setValue('provider', undefined)
                    }
                    setIsFilterOpen(newIsFilterOpen)
                  }}
                />
                <SizeDropdown
                  size={size}
                  onChangSize={(value) => {
                    setValue('size', value)
                  }}
                />
              </div>
            </div>

            <DataTable
              data={userSummaries?.data.users ?? []}
              columns={CustomerColumn()}
            />
            <div className="flex w-full items-center justify-center">
              <Pagination
                totalPages={pageInfo.total_page}
                currentPage={formValues.page}
                onPageChange={(page: number): void => {
                  setValue('page', page)
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </FormProvider>
  )
}

export default CustomersList
